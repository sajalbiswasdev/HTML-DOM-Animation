function myMove() {
    const animation = document.getElementById("animate");
    let pos = 0;

    const interval = setInterval(frame, 5);

    function frame() {
        if (pos < 350) {
            pos++;
            animation.style.top = pos + "px";
            animation.style.left = pos + "px";
    }else {
        clearInterval(interval);
    }
}
}
myMove();
