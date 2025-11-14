var running = false;
function startRun() {
    if(!running) {
        run();
        running = true;
    }
}
function run(){
    ctx.clearRect(0,0,width,height);
    updateScreen()
    Camera.move()

    requestAnimationFrame(run);
}