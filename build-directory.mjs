import { readFile, mkdir, writeFile } from "node:fs/promises";
import { runInNewContext } from "node:vm";

const registry = {};
runInNewContext(await readFile("app.js", "utf8") +
  "\nObject.assign(registry, { loadStaticCatalogue, directoryEntries, cookingType, refrigerationType, cleaningType });", {
  registry,
  document: { addEventListener() {} },
  location: { pathname: "/" },
  fetch: async path => ({
    ok: true,
    json: async () => JSON.parse(await readFile("." + path, "utf8"))
  })
});
const { products } = await registry.loadStaticCatalogue();
await mkdir("data/directory", { recursive: true });
for (const [directory, classify] of [["cleaning", registry.cleaningType], ["cooking", registry.cookingType], ["refrigeration", registry.refrigerationType]]) {
  const entries = registry.directoryEntries(products, directory, classify).map(({ product, type }) => {
    const { brand, sku, productName, subcategory, modelNumber, imageUrls } = product;
    return { type, product: { brand, sku, productName, subcategory, modelNumber, imageUrls: imageUrls?.slice(0, 1) } };
  });
  if (!entries.length) throw new Error("No products indexed for " + directory);
  await writeFile("data/directory/" + directory + ".json", JSON.stringify(entries));
  console.log(directory + ": " + entries.length + " indexed products");
}
