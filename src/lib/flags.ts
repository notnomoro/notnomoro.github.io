export const FLAG_HASHES = [
  "a8a6ccd454a43cff6dd4793fc44096783a1246ac87ceed6e2167d4807e930966",
  "610686668b92473f75e8395894ae01137b9dea382fb1182ada4a7d17460077fe",
  "1fc2ed61b10015d45adcc4e5f7b2a15e8d1dcbf1226993fbcfd4726ef771daf2",
  "4f9dd625a5fb6c66439b8aece72222465a5b0145d288ea831637cdc282eaf1a2",
  "79ed2c3ce74048866e1bc4bfc8ddaab864967cfc7694c8b11965ea8895dfabfb",
  "260ed957fffccbdd40ec6266762ce6a531822c8cc2a9ab51a152627a94bef4cc",
  "cf4a8ba8be2f31947f993dcc3d6f21615a0e0885d999ceba86f25c5498551aed",
  "f8b59143c4f8bcd8ecc602af7be3567669066731083e497f20ea07aef046d682",
  "4acd3957edb3377fcb49fa3987c0d0e9bd898ff1912ada9fac40ef89967380f0",
  "18d839c927a54429616a5f3284eea3d1afdb6507943566b305bfa033a0b2c2e6",
  "ff36848ca93614419b062bdbf0680843ba23e59c284381b6844ee9b1c511331d",
  "4396559084570dc568583b4d39751d0f5a57967f26976c29fec7e998a5ddc028",
  "3e96005e9b362e709fac317e0bfa3144466e0b9a4e56ebc4d0b852eb259e1701",
] as const;

export const FLAG_HINTS: { es: [string, string, string]; en: [string, string, string] }[] = [
  {
    es: ["Mira el código de la portada.", "Hay un comentario que no se pinta.", "Empieza por FERRAN y habla de ver el código."],
    en: ["Look at the homepage source.", "A comment is never painted.", "It starts with FERRAN and talks about viewing source."],
  },
  {
    es: ["robots.txt niega un camino.", "Ese camino existe.", "El archivo muerto aún respira."],
    en: ["robots.txt disallows a path.", "That path exists.", "The dead archive still breathes."],
  },
  {
    es: ["Abre las herramientas del navegador.", "La consola saluda.", "Escribe help()."],
    en: ["Open the browser tools.", "The console says hello.", "Type help()."],
  },
  {
    es: ["El pie del blog esconde un galimatías.", "Es ROT13.", "Gira las letras trece puestos."],
    en: ["The blog footer hides a scramble.", "It is ROT13.", "Rotate the letters thirteen places."],
  },
  {
    es: ["Una imagen de la portada tiene un alt largo.", "No es texto: es Base64.", "Decodifícalo en el juego de decodificadores."],
    en: ["A homepage image has a long alt.", "It is not prose: it is Base64.", "Decode it in the toy decoders."],
  },
  {
    es: ["Selecciona el pie de una nota.", "Hay texto del color del fondo.", "Seleccionar es mirar."],
    en: ["Select the foot of a note.", "Some text matches the background.", "Selecting is looking."],
  },
  {
    es: ["Inspecciona una tarjeta del índice.", "Hay un atributo data-pista.", "El dato estaba en la tarjeta."],
    en: ["Inspect a card on the index.", "There is a data-pista attribute.", "The clue was on the card."],
  },
  {
    es: ["La cara de la portada no está vacía.", "Lee la descripción de la imagen.", "La imagen tiene memoria."],
    en: ["The face on the homepage is not empty.", "Read the image description.", "The image has a memory."],
  },
  {
    es: ["Lee notas de verdad, no solo ábrelas.", "A la quinta, mira el almacenamiento local.", "La clave se llama pista_9."],
    en: ["Actually read notes, do not just open them.", "On the fifth, look at local storage.", "The key is pista_9."],
  },
  {
    es: ["Abre el inspector de estilos.", "Mira las variables de :root.", "Hay una que se llama flag-10."],
    en: ["Open the style inspector.", "Look at the :root variables.", "One of them is named flag-10."],
  },
  {
    es: ["En el buscador del blog, lista con detalle.", "ls -la muestra un archivo que ls no muestra.", "Ábrelo con cat."],
    en: ["On the blog prompt, list with detail.", "ls -la shows a file ls hides.", "Open it with cat."],
  },
  {
    es: ["En la serie, hay un bloque que no se ve.", "Lee solo la primera letra de cada línea.", "Las primeras letras."],
    en: ["In the series, a block is not shown.", "Read only the first letter of each line.", "The first letters."],
  },
  {
    es: ["Cada escondite deja un trozo numerado.", "Léelos del 1 al 12.", "La flag es FERRAN{ y esa palabra }."],
    en: ["Each hiding place leaves a numbered shard.", "Read them from 1 to 12.", "The flag is FERRAN{ and that word }."],
  },
];

export async function hashFlag(value: string): Promise<string> {
  const data = new TextEncoder().encode(value.trim());
  const digest = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

export async function matchFlag(value: string): Promise<number> {
  const hash = await hashFlag(value);
  return FLAG_HASHES.indexOf(hash as (typeof FLAG_HASHES)[number]);
}
