function toggleLogo(event) {
    console.log(event.target.src.indexOf('prayagpathik-hin'));
    if (event.target.src.indexOf('prayagpathik-hin') !== -1) {
        event.target.src = "./media/prayagpathik.png";
    }
    else {
        event.target.src = "./media/prayagpathik-hin.png";
    }
    console.log(event.target.src);
}