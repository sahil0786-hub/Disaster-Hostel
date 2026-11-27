HOSTEL GALLERY PHOTOS

The new gallery currently displays sample online photos from Unsplash.
To use real Disasters Hostel photos, replace the gallery image URLs in the
Gallery section of index.html with local paths such as:

assets/images/hostel-room-1.jpg
assets/images/hostel-common-area.jpg
assets/images/dining.jpg

For each gallery tile, change BOTH its <img src="..."> and its button's
 data-full="..." value to the same local path, so the enlarged view works.
You can keep your photos in this folder. Static HTML has no server-side upload
feature, so dropping files into this folder alone will not automatically publish
or display them; the HTML paths must be updated too.
