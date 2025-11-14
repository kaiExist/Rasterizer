
function getInsideBoundingBox(point, t1, t2, t3){
    const xMax = Math.max(t1.x, t2.x, t3.x);
    const xMin = Math.min(t1.x, t2.x, t3.x);
    const yMax = Math.max(t1.y, t2.y, t3.y);
    const yMin = Math.min(t1.y, t2.y, t3.y);
    return point.x > xMin && point.x < xMax && point.y> yMin && point.y < yMax;
}

function getSideOfLine(point1, l1, l2){
    var ap = Vect.sub(point1, l2);
    var ab = Vect.sub(l1, l2);
    var abPerp = new Vect(ab.y,-ab.x);
    return Vect.dot(ap,abPerp)<=0;
}

function getInsideTriangle(point, t1, t2, t3){
    var a = getSideOfLine(point,t1,t2);
    var b = getSideOfLine(point,t2,t3);
    var c = getSideOfLine(point,t3,t1);
    return a&&b&&c;
}


function worldPointToCameraPoint(point){
    return Camera.Transform.toLocalPoint(point);
}

function cameraPointToScreenSpace(point){
    var screenHeight_world = Math.tan(Camera.FOV/2);
    var pixelsPerWorldHeight = height/screenHeight_world/point.z;

    var pixelOffset = new Vect(point.x*pixelsPerWorldHeight,point.y*pixelsPerWorldHeight);
    return new Vect3(
        width / 2 + point.x * pixelsPerWorldHeight,
        height / 2 - point.y * pixelsPerWorldHeight,
        point.z
    );

}

function cameraTriangleToScreenSpace(triangles){
    var p1 = cameraPointToScreenSpace(triangles[0]);
    var p2 = cameraPointToScreenSpace(triangles[1]);
    var p3 = cameraPointToScreenSpace(triangles[2]);
    return [p1,p2,p3];
}
function trianglesToCameraSpace(triangles){
    var p1 = worldPointToCameraPoint(triangles[0]);
    var p2 = worldPointToCameraPoint(triangles[1]);
    var p3 = worldPointToCameraPoint(triangles[2]);
    return [p1,p2,p3];
}


function getTriangleNormal(triangle){
    return Vect3.normalize(Vect3.cross(Vect3.sub(triangle[1],triangle[0]),Vect3.sub(triangle[2],triangle[0])));
}

function getPixel(x,y,screenTriangles){
    var screenPoint = new Vect(x,y)
    var col = [0,0,0,255];
    for(var i = 0;i<screenTriangles.length;i++){
        var trianglePositions = screenTriangles[i];
        if(getInsideBoundingBox(screenPoint, trianglePositions[0],trianglePositions[1], trianglePositions[2])){
            if(getInsideTriangle(screenPoint, trianglePositions[0],trianglePositions[1], trianglePositions[2])){
                var brightness = -Vect3.dot(lightVect, getTriangleNormal(triangles[i]))/2+0.5;
                //console.log(brightness);
                col = [0, 0, Math.max(0,brightness*255), 255];
            }
        }
    }
    return col;
};
function painterSortFunc(triangle){
    var addedZ = triangle[0].z+triangle[1].z+triangle[2].z;
    return addedZ;
}
function painterSort(triangles){
    var sortedTriangles = [];
    for(var i = 0;i<triangles.length;i++){
        sortedTriangles.push([triangles[i],painterSortFunc(triangles[i]),getTriangleNormal(triangles[i])]);
    }
    sortedTriangles.sort((a,b)=>{return a[1]-b[1]});
    return sortedTriangles;
}
function worldTrianglesToLocalTriangles(triangles){
    var localTriangles = [];
    for(var i = 0;i<triangles.length;i++){
        localTriangles.push(trianglesToCameraSpace(triangles[i]));
    }
    return localTriangles;
}
function backfaceCull(triangles){
    var culledTriangles = [];
    for(var i = 0;i<triangles.length;i++){
        if(Vect3.dot(getTriangleNormal(triangles[i]),Camera.Transform.basis[2])>0){continue}
        culledTriangles.push(triangles[i]);
    }
    return culledTriangles;
}
function addNewPoint(pos, i) {
    model.rasterizerPoints.push(new RasterizerPoint(
        pos,//pos
        model.textureCoords[i],//texcoords
        model.normals[i]//normals
    ));
}
function addSplitPoint(pos, a, b, t) {
    return(new RasterizerPoint(
        pos,//pos
        Vec2.lerp(model.textureCoords[a], model.textureCoords[b], t),//texcoords
        Vect3.lerp(model.normals[a], model.normals[b], t)//normals
    ));
}
function clipping(triangles){
    var clippedTriangles = [];
    for(var i = 0; i < triangles.length; i ++) {
        var trangle = triangles[i][0];
        var normal = triangles[i][2];
        var clip = [
            trangle[0].z <= nearClipDist,
            trangle[1].z <= nearClipDist,
            trangle[2].z <= nearClipDist
        ];
        var clipCount = clip[0] + clip[1] + clip[2];
        switch(clipCount) {
            case 0:
                //just add all the points to the output, no changes
                /*
                addNewPoint(triangles[i][0], i + 0);
                addNewPoint(triangles[i][1], i + 1);
                addNewPoint(triangles[i][2], i + 2);
                */
                clippedTriangles.push([trangle,normal]);
                break;
            case 1:
                //Figure out which point needs to be clipped
                var idxClip = clip[0]? 0: clip[1]? 1: 2;
                var idxNext = (idxClip + 1) % 3;
                var idxPrev = (idxClip + 2) % 3;

                var pointClip = trangle[idxClip];
                var pointA = trangle[idxNext];
                var pointB = trangle[idxPrev];

                //find where along the edges the depth cut occurs
                var fracA = (nearClipDist - pointClip.z) / (pointA.z - pointClip.z);//we know the denominator isn't zero because pointA.z is above nearClipDist and pointClip.z is below nearClipDist :)
                var fracB = (nearClipDist - pointClip.z) / (pointB.z - pointClip.z);

                //new traingle points (in view space)
                var clipAlongEdgeA = Vect3.lerp(pointClip, pointA, fracA);
                var clipAlongEdgeB = Vect3.lerp(pointClip, pointB, fracB);
                
                //create new trangles
                clippedTriangles.push([[clipAlongEdgeB, clipAlongEdgeA, pointB],normal]);
                
                clippedTriangles.push([[clipAlongEdgeA, pointA, pointB],normal]);
                /*
                addSplitPoint(clipAlongEdgeB, i + idxClip, i + idxPrev, fracB);
                addSplitPoint(clipAlongEdgeA, i + idxClip, i + idxNext, fracA);
                addNewPoint(pointB, i + idxPrev);

                addSplitPoint(clipAlongEdgeA, i + idxClip, i + idxNext, fracA);
                addNewPoint(pointA, i + idxNext);
                addNewPoint(pointB, i + idxPrev);
                */
                break;
            case 2:
                
                //figure out which point remains, and the two that need to be clipped :)
                var idxNonClip = !clip[0]? 0: clip[1]? 2: 1;
                var idxNext = (idxNonClip + 1) % 3;
                var idxPrev = (idxNonClip + 2) % 3;

                var pointNonClip = trangle[idxNonClip];
                var pointA = trangle[idxNext];
                var pointB = trangle[idxPrev];

                var fracA = (nearClipDist - pointNonClip.z) / (pointA.z - pointNonClip.z);
                var fracB = (nearClipDist - pointNonClip.z) / (pointB.z - pointNonClip.z);

                var clipAlongEdgeA = Vect3.lerp(pointNonClip, pointA, fracA);
                var clipAlongEdgeB = Vect3.lerp(pointNonClip, pointB, fracB);

                clippedTriangles.push([[clipAlongEdgeB, pointNonClip, clipAlongEdgeA],normal]);
                
                /*
                addSplitPoint(clipAlongEdgeB, i + idxNonClip, i + idxPrev, fracB);
                addNewPoint(pointNonClip, i + idxNonClip);
                addSplitPoint(clipAlongEdgeA, i + idxNonClip, i + idxNext, fracA);
                */
                break;
        }

    }
    return clippedTriangles;
}
function updateScreen(){
    /*
    var startTime = performance.now();//more accurate date.now()
    var x = 0;
    var y = 0;
    var screenTriangles = [];
    for(var i = 0;i<triangles.length;i++){
        screenTriangles.push(trianglesToScreenSpace(triangles[i]));
    }
    for(var i = 0;i<imageData.data.length;i+=4){
        var pixel = getPixel(x, y, screenTriangles);
        imageData.data[i] = pixel[0];
        imageData.data[i+1] = pixel[1];
        imageData.data[i+2] = pixel[2];
        imageData.data[i+3] = pixel[3];

        x ++;
        if(x === width) {
            x = 0;
            y ++;
        }
    }
    console.log(performance.now()-startTime);
    var startTime = performance.now();//more accurate date.now()
    ctx.putImageData(imageData,0,0);
    console.log(triangles)
    */ 
    var sorted = clipping(painterSort(worldTrianglesToLocalTriangles(backfaceCull(triangles))));
    for(var i = sorted.length-1; i>=0;i--){
        var screenTriangle = cameraTriangleToScreenSpace(sorted[i][0]);
        fill(0,0,Math.min(Math.max(Vect3.dot(Vect3.normalize(sorted[i][1]),lightVect)*125+125,20),255));
        //console.log(sorted[i][1]);
        triangle(
            screenTriangle[0].x,screenTriangle[0].y,
            screenTriangle[1].x,screenTriangle[1].y,
            screenTriangle[2].x,screenTriangle[2].y,
        );
    }
}

function ensureCCW(a, b, c) {
    const ab = Vect.sub(b, a);
    const ac = Vect.sub(c, a);
    const cross = ab.x * ac.y - ab.y * ac.x;
    return cross < 0 ? [a, c, b] : [a, b, c]; // Flip if clockwise
}
function isDegenerate(a, b, c) {
    const ab = Vect.sub(b, a);
    const ac = Vect.sub(c, a);
    const cross = ab.x * ac.y - ab.y * ac.x;
    return Math.abs(cross) < 1e-6;
}

function parseOBJ(text) {
    const vertices = [];
    const faces = [];
    // Split the text into lines
    const lines = text.split('\n');
    
    for (let line of lines) {
        // Trim leading/trailing whitespace and split by one or more spaces
        const parts = line.trim().split(/\s+/);

        
        if (parts[0] === 'v') {
            // Vertex position (v x y z)
            vertices.push({
                x: parseFloat(parts[1]),
                y: parseFloat(parts[2]),
                z: parseFloat(parts[3])
            });
        } else if (parts[0] === 'f') {
            // Face (f v1 v2 v3 ...)
            // Note: OBJ indices are 1-based, so we subtract 1
            faces.push([
                parseInt(parts[1]) - 1,
                parseInt(parts[2]) - 1,
                parseInt(parts[3]) - 1
            ]);
        }
        // The OBJ format also includes 'vt' (texture coords), 'vn' (normals), etc., 
        // which would need additional parsing to fully support all features.
    }
    return { vertices: vertices, faces: faces };
}

// Example usage: Fetch an OBJ file and parse it
async function loadAndParseObj(url) {
    try {
        var response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const objText = await response.text();
        const objData = parseOBJ(objText);
        console.log("Parsed OBJ Data:", objData);
        return (objData);
        // The next step would be to pass this data to a rendering engine (like WebGL)
    } catch (error) {
        console.error("Could not load or parse OBJ file:", error);
    }
}

function updateTriangles(vertices, faceIndeces){
    var startTime = performance.now();//more accurate date.now()
    triangles = [];
    for(var i = 0;i<faceIndeces.length;i++){
        if(faceIndeces[i].length>=3){
            for(var j= 2;j<faceIndeces[i].length;j++){
                var point1 = (Vect3.mult(vertices[faceIndeces[i][0]],1));
                var point2 = (Vect3.mult(vertices[faceIndeces[i][j-1]],1));
                var point3 = (Vect3.mult(vertices[faceIndeces[i][j]],1));
                if(!isDegenerate(point1,point2,point3)){
                    triangles.push([point1,point2,point3]);
                }
            }
        }
    }
    console.log(faceIndeces);
    console.log((performance.now() - startTime) + " for the depressing part");
    var startTime = performance.now();//more accurate date.now()
    updateScreen();
    console.log((performance.now()-startTime) + " for the dissppaning ng");
}
async function updateMesh() {
    var startTime = performance.now();//more accurate date.now()
    console.log(mesh.files);
    const url = URL.createObjectURL(mesh.files[0]);
    const meshStats = await loadAndParseObj(url);
    console.log(performance.now() - startTime);
    var startTime = performance.now();//more accurate date.now()
    console.log(meshStats);
    updateText(mesh.files[0].name.replace(".obj",""))
    updateTriangles(meshStats.vertices, meshStats.faces);
    console.log(performance.now() - startTime);
}

async function updateMeshFromURL(url){
    const meshStats = await loadAndParseObj(url);
    console.log(performance.now() - startTime);
    var startTime = performance.now();//more accurate date.now()
    console.log(meshStats);
    updateText(url.replace(".obj","").replace("models/",""))
    updateTriangles(meshStats.vertices, meshStats.faces);
    console.log(performance.now() - startTime);
}

function loadModel(modelName) {
    const filePath = `models/${modelName}.obj`; // adjust path as needed
    fetch(filePath)
        .then(response => response.text())
        .then(objData => {
            // You'd parse and render the OBJ data here
            updateMeshFromURL(filePath);
            console.log(filePath);
            // Example: parseOBJ(objData); renderModel(parsedData);
        })
        .catch(error => {
            console.error(`Failed to load ${modelName}:`, error);
        });
}