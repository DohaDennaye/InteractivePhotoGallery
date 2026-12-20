function upDate(previewPic) {

    console.log("upDate function triggered!");

    console.log("Image alternative text:", previewPic.alt);
    console.log("Image source:", previewPic.src);

    // Change the background image
    document.getElementById("image").style.backgroundImage =
        "url('" + previewPic.src + "')";

    // Change the displayed text
    document.getElementById("image").innerHTML =
        previewPic.alt;
}


function unDo() {

    console.log("unDo function triggered!");

    // Restore the original background
    document.getElementById("image").style.backgroundImage =
        "url('')";

    // Restore the original text
    document.getElementById("image").innerHTML =
        "Hover over or focus on an image below to display it here.";
}


function addTabFocus() {

    console.log("Page loaded! Adding tabindex to images.");

    // Select all gallery images
    let images = document.querySelectorAll(".preview");

    // Loop through every image
    for (let i = 0; i < images.length; i++) {

        // Add tabindex using JavaScript
        images[i].setAttribute("tabindex", "0");

        console.log("Tabindex added to image number " + (i + 1));
    }
}