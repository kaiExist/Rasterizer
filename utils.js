var canvas = document.getElementById("canvas");
var mesh = document.getElementById("mesh");
var cell = document.getElementById("cells");
var textBox = document.getElementById("explanation");

var keys = [];
var mouseIsPressed = false;
var mouseButton = [];
var mouseX = 0;
var mouseY = 0;
var pmouseX = mouseX;
var pmouseY = mouseY;

function updateText(value) {
    console.log(value);
    switch (value) {
        case "cell wall":
            textBox.textContent = "The cell wall is present in plants, fungi, and archaebacteria, eubacteria, and protists. It protects the cell and gives it structure. All cells with a cell wall have a cell membrane inside the cell wall"
            break;
        case "centrole":
            textBox.textContent = "The centriole is made of microtubules. It is used in cell division in which it moves the chromosome to opposite ends."
            break;
        case "chloroplast":
            textBox.textContent = "The chloroplast is an organelle in plants, and in some protists. The chloroplast is used to convert sunlight into glucose to be used by the plant."
            break;
        case "chromosome":
            textBox.textContent = "The chromosome contains all the DNA inside the cell. It is only in the condensed form during cell division where you can see it. It is the basis for miosis and mitosis."
            break;
        case "cylia":
            textBox.textContent = "cilia is something at the edge of some eukaryotic cells. It is used in places like our lungs to move dust out or in female reproductive systems to move the egg. It can also be used for sensing things around our cell like the hairs on our bodies."
            break;
        case "cytoplasm":
            textBox.textContent = "A cytoplasm is a gel-like substance inside the cell where all of the organelles are. Most of the organelles are encompassed by the cytoplasm except for the nucleus and mitochondria along with other membrane bound organelles."
            break;
        case "cytoskeleton":
            textBox.textContent = "The cytoskeleton gives a cell shape and structure. It can help move things like the transport vesicles around the cell. It moves cells though proteins like myosin."
            break;
        case "flagelum":
            textBox.textContent = "A flagellum is a type of cytoskeleton outside of cells that helps it move around. It is in many cells including human sperm cells and some bacteria. "
            break;
        case "golgi":
            textBox.textContent = "The golgi apparatus is an organelle involved in protein synthesis. It packages and directs the proteins to where it needs to be. It receives the proteins from the endoplasmic reticulum."
            break;
        case "lysosome":
            textBox.textContent = "The lysosome is an organelle that is inside the animal cell. It breaks down waste and debris using enzymes. It is used to return the waste products back into the cytoplasm."
            break;
        case "membrane":
            textBox.textContent = "The cell membrane is an outer layer that separates each cell. It is semi permeable which means that it only lets certain things in and out. the cell membrane is in every cell."
            break;
        case "mitocondria":
            textBox.textContent = "The mitochondria is the powerhouse of the cell. It is in charge of producing ATP using the food we eat. It is a special organelle in that it has its own membrane and ribosomes."
            break;
        case "neuclear pore":
            textBox.textContent = "The nuclear envelope is the outer layer of the nucleus and it has holes in it called the nuclear pores which let things in and out. The nuclear envelope protects the nucleus and gives it structure. "
            break;
        case "neucleolus":
            textBox.textContent = "The nucleolus is inside the nucleus.It makes rRna which is an important part of ribosomes which are the things that make proteins. It is located in the center of the nucleus"
            break;
        case "neucleus":
            textBox.textContent = "The nucleus is the place where DNA is stored in the cell. It is covered by the nuclear envelope which separates it from the rest of the cell. Another part of the nucleus is the nucleolus which makes ribosomes."
            break;
        case "peroxisome":
            textBox.textContent = "The peroxisome is a small organelle that breaks down toxic substances like hydrogen peroxide. The peroxisome is located in almost all eukaryotic cells."
            break;
        case "ribosome":
            textBox.textContent = "The ribosome is an organelle in all cells. It is an important part of protein synthesis. It reads information from mRNA which tells it how to make the proteins."
            break;
        case "rough ER":
            textBox.textContent = "The rough ER is a part of protein synthesis. It has many ribosomes on its surface that input unfolded protein chains into it. It folds the proteins which makes it function properly and then sends it to the golgi apparatus"
            break;
        case "smooth ER":
            textBox.textContent = "The smooth ER is an organelle that makes lipids and detoxifies harmful substances.  It is called the smooth ER because unlike the rough ER it doesn’t have ribosome."
            break;
        case "vacuole":
            textBox.textContent = "The vacuole is an organelle that stores water, nutrients, and waste products. It is smaller and temporary inside the animal cells, and very large and permanent inside the plant cells. Inside the plant cells the vacuole can push away the other organelles due to its large size."
            break;
        case "vesicle":
            textBox.textContent = "The transport vesicles are small protein packages that move things like proteins and lipids between cells. When it ejects its components, it merges with the organelle and releases the molecules"
            break;
    }
}





var keyPressed = function(e) {
    console.log("key " + e.key.toString() + " pressed");
    keys[e.key] = true;
};
var keyReleased = function(e) {
    keys[e.key] = false;
};

var mousePressed = function(e) {
    mouseIsPressed = true;
    mouseButton[e.button] = true;
    console.log(cell);
};
var mouseReleased = function(e) {
    mouseIsPressed = false;
    mouseButton[e.button] = false;
};
var mouseMoved = function(e) {
    pmouseX = mouseX;
    pmouseY = mouseY;
    mouseX += e.movementX;
    mouseY += e.movementY;
    Camera.Transform.yaw -= e.movementX/600;
    Camera.Transform.pitch -= e.movementY/600;
    if(mouseIsPressed) {
        mouseDragged(e);
    }
};
var mouseDragged = function(e){

}
canvas.addEventListener("mousedown", mousePressed);
canvas.addEventListener("mouseup", mouseReleased);
canvas.addEventListener("mousemove", mouseMoved);
canvas.addEventListener("click", async () => {
    await canvas.requestPointerLock({
        unadjustedMovement: true,
    });
});
document.body.addEventListener("keydown", keyPressed);
document.body.addEventListener("keyup", keyReleased);

var meshStats = {
    faces:[],
    vertices:[]
}
var ctx = canvas.getContext("2d");
ctx.lineJoin = "bevel";


canvas.width = 386*2;
canvas.height = 216*2;

const nearClipDist = 0.05;

//canvas.style.transformOrigin = "top left";
//canvas.style.imageRendering = "pixelated";

var Camera = {
    Transform: new Transform(0,0,new Vect3(0,1,-15),1),
    vel: new Vect3(0,0,0),
    FOV: Math.PI/3,
    move: function(){
        //console.log(this.Transform.basis);
        if(keys["w"]){
            this.vel.add(Vect3.mult(this.Transform.basis[2],0.01));
        }
        if(keys["s"]){
            this.vel.add(Vect3.mult(this.Transform.basis[2],-0.01));
        }
        if(keys["a"]){
            this.vel.add(Vect3.mult(this.Transform.basis[0],-0.01));
        }
        if(keys["d"]){
            this.vel.add(Vect3.mult(this.Transform.basis[0],0.01));
        }
        if(keys[" "]){
            this.vel.add(Vect3.mult(this.Transform.basis[1],0.01));
        }
        if(keys["Shift"]){
            this.vel.add(Vect3.mult(this.Transform.basis[1],-0.01));
        }
        this.Transform.position.add(this.vel);
        this.vel.mult(0.9);
    }
}

var width = canvas.width;
var height = canvas.height;

var imageData = ctx.getImageData(0,0,canvas.width,canvas.height);
console.log(imageData);

var triangles = [];
var lightVect = new Vect3(0,0,-1);


function quadEaseOut(t) {
    var t = Math.min(t, 1);
    return (2 - t) * t;
}
function quadEaseIn(t) {
    var t = Math.min(Math.max(t, 0), 1);
    return t * t;
}

function ellipse(x, y, w, h, isStroke) {
    ctx.beginPath();
    var w = w / 2;
    var h = h / 2;
    ctx.moveTo(x + w, y);
    for(var deg = 0; deg < Math.PI * 2; deg += Math.PI / 20) {
        ctx.lineTo(x + cos(deg) * w, y + sin(deg) * h);
    }
    if(isStroke) {
        ctx.closePath();
        ctx.stroke();
    }
    else {
        ctx.fill();
    }
}
function fill(r, g, b, a) {
    if(arguments.length === 3) {
        ctx.fillStyle = "rgb(" + [r,g,b].join(", ") + ")";
    }
    else {
        ctx.fillStyle = "rgba(" + [r,g,b,a/255].join(", ") + ")";
    }
}
function arc(x, y, w, h, start, stop) {
    ctx.beginPath();
    var w = w / 2;
    var h = h / 2;
    ctx.moveTo(x, y);
    for(var deg = start; deg < stop; deg += Math.PI / 10) {
        ctx.lineTo(x + cos(deg) * w, y + sin(deg) * h);
    }
    deg = stop;
    ctx.lineTo(x + cos(deg) * w, y + sin(deg) * h);
    ctx.closePath();
    ctx.fill();
}
function line(x, y, x2, y2) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x2, y2);
    ctx.stroke();
}

function triangle(x1, y1, x2, y2, x3, y3) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.lineTo(x3, y3);
    ctx.fill();
}
function random(a, b) {
    if(arguments.length === 1) {
        return Math.random() * a;
    }
    else {
        return Math.random() * (b - a) + a;
    }
}
function lerp(x, y, t) {
    return x + (y - x) * t;
}

function saveTxt(txt) {
    /*
    const blob = new Blob([txt], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = 'thing.txt'; // Suggest a default filename
    document.body.appendChild(a); // Append to body to make it clickable
    a.click();
    document.body.removeChild(a); // Remove the temporary element
    URL.revokeObjectURL(url); // Clean up the object URL
    */
    navigator.clipboard.writeText(txt);
}

function SixValueLerp(a,b,c,d,e,f,t){
    switch (Math.floor(t)){
        case 0:
            return lerp(a,b,t-Math.floor(t));
        case 1:
            return lerp(b,c,t-Math.floor(t));
        case 2:
            return lerp(c,d,t-Math.floor(t));
        case 3:
            return lerp(d,e,t-Math.floor(t));
        case 4:
            return lerp(e,f,t-Math.floor(t));
        case 5:
            return lerp(f,a,t-Math.floor(t));
    }
}

function fitToArray(number, divisions){
    var lower = number - Math.floor(number);
    var higher = Math.ceil(number)-number;
    var index = Math.floor(number);
    var array = new Array(divisions);
    array.fill(0);
    array[index] = lower;
    array[(index+1)%array.length] = higher;
    return array;
}

function multiValueLerp(...things){
    var time = things[things.length - 1];
    return lerp(Math.floor(time), Math.ceil(time), time % 1);
}
