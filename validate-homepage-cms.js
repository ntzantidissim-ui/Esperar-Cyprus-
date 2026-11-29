import fs from "node:fs";
const app = fs.readFileSync("app.js", "utf8");
const index = fs.readFileSync("index.html", "utf8");
const css = fs.readFileSync("styles.css", "utf8");
const server = fs.readFileSync("server/src/server.js", "utf8");
const checks = {
 destinationFeedLoaded: app.includes("/api/public/content?category=destination&lang=") ,
 villageFeedLoaded: app.includes("/api/public/content?category=village&lang="),
 cmsRecordsMergedIntoHomepage: app.includes("cities.push(next)") && app.includes("Object.assign(existing"),
 villageGridHasStaticFallback: index.includes('id="villageGrid"') && index.includes("Lefkara") && app.includes("if(!host||!records.length)return"),
 homepageRetainsBundledContentOnApiFailure: app.includes("Bundled city and village content remains available"),
 sourceLinkRenderedSafely: index.includes('id="destSource"') && app.includes("source.href=c.source_url"),
 destinationPinsOnlyUpdatedWhenExisting: app.includes("querySelectorAll('.cyprus-map [data-city]')") && app.includes("el.dataset.city===id"),
 contentEscapedBeforeHtmlInsertion: app.includes("const escapeHTML=") && app.includes("escapeHTML(r.name)"),
 apiSupportsDestinationAndVillage: server.includes('"destination", "village"'),
 mobileStylesForCmsVillageCards: css.includes(".cms-village-card")
};
const failed = Object.entries(checks).filter(([,v])=>!v).map(([k])=>k);
console.log(JSON.stringify({checks,status:failed.length?"FAIL":"PASS",failed},null,2));
if(failed.length)process.exit(1);
