// Convierte los bloques ```tikz de las notas en SVG en línea, para que se vean en la web (Quartz).
// Solo se ejecuta en el workflow, sobre la copia del runner: las notas del repositorio no cambian.
// Uso: node tikz.mjs <carpeta de notas>
import fs from "node:fs"
import path from "node:path"
import { createRequire } from "node:module"

const require = createRequire(import.meta.url)
const tikzjax = require("node-tikzjax")
const tex2svg = tikzjax.default ?? tikzjax
const opentype = require("opentype.js")

const carpetaFuentes = path.join(
  path.dirname(require.resolve("node-tikzjax")),
  "../css/bakoma/ttf",
)
const fuentes = new Map()
function fuente(nombre) {
  if (!fuentes.has(nombre)) {
    const datos = fs.readFileSync(path.join(carpetaFuentes, `${nombre}.ttf`))
    fuentes.set(
      nombre,
      opentype.parse(datos.buffer.slice(datos.byteOffset, datos.byteOffset + datos.byteLength)),
    )
  }
  return fuentes.get(nombre)
}

const atributo = (attrs, nombre) => attrs.match(new RegExp(`(?:^|\\s)${nombre}="([^"]*)"`))?.[1]
const descodificar = (s) =>
  s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, "&")

// Las letras pasan a ser trazos: así el SVG no depende de las fuentes de TeX.
function textoATrazo(attrs, contenido) {
  const f = fuente(atributo(attrs, "font-family"))
  const tam = Number(atributo(attrs, "font-size"))
  if (!(tam > 0)) throw new Error("texto sin tamaño de fuente")
  let x = Number(atributo(attrs, "x") ?? 0)
  const y = Number(atributo(attrs, "y") ?? 0)
  let d = ""
  for (const c of descodificar(contenido)) {
    const glifo = f.charToGlyph(c)
    if (!glifo.index) {
      throw new Error(`falta el carácter U+${c.codePointAt(0).toString(16)} en ${f.names.fontFamily?.en}`)
    }
    d += glifo.getPath(x, y, tam).toPathData(2)
    x += (glifo.advanceWidth * tam) / f.unitsPerEm
  }
  const t = atributo(attrs, "transform")
  const relleno = atributo(attrs, "fill")
  return `<path stroke="none"${relleno ? ` fill="${relleno}"` : ""}${t ? ` transform="${t}"` : ""} d="${d}"/>`
}

async function dibujar(codigo) {
  const escala = Number(codigo.match(/^%!tikz\b.*?\bscale=([\d.]+)/m)?.[1] ?? 1)
  // Sin optimizar, cada letra conserva su fuente y su tamaño como atributos propios.
  const svg = await tex2svg(codigo, { disableOptimize: true })
  return svg
    .replace(/<text([^>]*)>([^<]*)<\/text>/g, (_, attrs, contenido) => textoATrazo(attrs, contenido))
    // El negro pasa a ser el color del texto de la página: funciona en modo claro y oscuro.
    .replace(/(stroke|fill)="(?:#000|#000000|black)"/g, '$1="currentColor"')
    .replace(/<svg([^>]*)>/, (_, attrs) => {
      const [, , ancho, alto] = attrs.match(/viewBox="([^"]*)"/)[1].split(/\s+/).map(Number)
      const viewBox = attrs.match(/viewBox="[^"]*"/)[0]
      const px = (pt) => ((pt * escala * 4) / 3).toFixed(1)
      return (
        `<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagrama" ` +
        `width="${px(ancho)}" height="${px(alto)}" ${viewBox} fill="currentColor" ` +
        `style="max-width:100%;height:auto;overflow:visible">`
      )
    })
    .replace(/\s*\n\s*/g, " ")
}

const carpeta = process.argv[2]
if (!carpeta) throw new Error("Uso: node tikz.mjs <carpeta de notas>")

let hechos = 0
let fallos = 0
for (const relativa of fs.readdirSync(carpeta, { recursive: true })) {
  if (!relativa.endsWith(".md")) continue
  const archivo = path.join(carpeta, relativa)
  const original = fs.readFileSync(archivo, "utf8")
  // El prefijo permite bloques dentro de citas (>) o de listas.
  const bloques = /^([ \t>]*)```tikz[^\n]*\n([\s\S]*?)\n[ \t>]*```[ \t]*\r?$/gm
  let salida = ""
  let desde = 0
  for (const b of original.matchAll(bloques)) {
    const [todo, prefijo, cuerpo] = b
    const codigo = cuerpo
      .split(/\r?\n/)
      .map((l) => (l.startsWith(prefijo) ? l.slice(prefijo.length) : l))
      .join("\n")
    let nuevo = todo
    try {
      const svg = await dibujar(codigo)
      nuevo = `${prefijo}\n${prefijo}<div class="tikz" style="text-align:center;margin:1.5rem 0">${svg}</div>\n${prefijo}`
      hechos++
    } catch (e) {
      // Un diagrama con errores no impide publicar: se queda como código y se avisa en Actions.
      fallos++
      console.log(`::warning title=Diagrama TikZ sin convertir::${relativa}: ${e.message}`)
    }
    salida += original.slice(desde, b.index) + nuevo
    desde = b.index + todo.length
  }
  if (desde) fs.writeFileSync(archivo, salida + original.slice(desde))
}
console.log(`Diagramas TikZ convertidos: ${hechos}. Con errores: ${fallos}.`)
