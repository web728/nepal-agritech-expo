// Run from existing Next.js project root. Moves the old public PDF and updates common JSX links.
import { existsSync, mkdirSync, renameSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const old='public/downloads/nepal-agritech-2027-brochure.pdf', target='private/nepal-agritech-2027-brochure.pdf';
mkdirSync('private',{recursive:true});
if(existsSync(old)&&!existsSync(target))renameSync(old,target);
else if(existsSync(old))throw Error('Both public and private PDFs exist. Remove the public copy manually after checking the private copy.');
if(!existsSync(target))throw Error('Place the official PDF in '+target);
function walk(dir){for(const e of readdirSync(dir,{withFileTypes:true})){const path=join(dir,e.name);if(e.isDirectory())walk(path);else if(/\.tsx?$/.test(e.name)){let s=readFileSync(path,'utf8'),before=s;if(path.endsWith('content/site.ts')){s=s.replace(/href:\s*["']\/downloads\/nepal-agritech-2027-brochure\.pdf["']/g,'href: "/brochure"');s=s.replace(/href:\s*["']\/exhibit#enquire["']/g,'href: "/book-a-stand"');s=s.replace(/(visit:\s*\{[^}]*?href:\s*)["']\/visit["']/g,'$1"/visitor-registration"');}else{s=s.replace(/href=\{brochure\.href\}\s+download(?:=\{brochure\.fileName\})?/g,'href="/brochure"');s=s.replace(/href=["']\/downloads\/nepal-agritech-2027-brochure\.pdf["']/g,'href="/brochure"');s=s.replace(/href=["']\/exhibit#enquire["']/g,'href="/book-a-stand"');}if(s!==before){writeFileSync(path,s);console.log('Updated',path);}}}}
walk('src');console.log('Review changes with git diff; remove any remaining direct public PDF URLs and download attributes on /brochure links.');
