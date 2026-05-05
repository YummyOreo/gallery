import { newGallery, importPhotos } from "./gallery.js";

let mscImages = importPhotos("./gallery/msc/", 3, "jpg")
let eventImages = importPhotos("./gallery/event/", 9, "jpg")
let protestImages = importPhotos("./gallery/protest/", 8, "jpg")
let sportsImages = importPhotos("./gallery/sports/", 2, "jpg")

let fullImages = [...protestImages, ...eventImages, ...sportsImages, ...mscImages];

let gallery = newGallery(fullImages, document.getElementById("protest"))
