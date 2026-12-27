import {cpSync,mkdirSync,rmSync} from "node:fs";
rmSync("dist",{recursive:true,force:true});
mkdirSync("dist");
for(const file of ["images", "css", "fonts", "js", "index.html", "profile.html", "book.html", "contact.html", "menu.html", "payment.html", "about.html", "order-status.html", "cart.html", "order.html", "order-history.html"])cpSync(file,"dist/"+file,{recursive:true});
