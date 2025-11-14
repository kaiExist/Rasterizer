class Vect {
    constructor(x, y) {
        this.x = x || 0;
        this.y = y || 0;
    }
    static get(v) {
        return new Vect(v.x, v.y);
    }
    static add(v1, v2) {
        return new Vect(v1.x + v2.x, v1.y + v2.y);
    }
    static sub(v1, v2) {
        return new Vect(v1.x - v2.x, v1.y - v2.y);
    }
    static mult(v1, s) {
        return new Vect(v1.x * s, v1.y * s);
    }
    static div(v1, s) {
        return new Vect(v1.x / s, v1.y / s);
    }
    static dist(v1, v2, x2, y2) {
        if(arguments.length === 2) {
            var x = v2.x - v1.x;
            var y = v2.y - v1.y;
            return Math.sqrt(x * x + y * y);
        }
        else {
            var dx = x2 - v1;
            var dy = y2 - v2;
            return Math.sqrt(dx * dx + dy * dy);
        }
    }
    static sqrDist(v1, v2) {
        var x = v2.x - v1.x;
        var y = v2.y - v1.y;
        return x * x + y * y;
    }
    static normalize(v) {
        var mag = v.mag();
        return Vect.div(v, mag);
    }
    static dot(v1, v2) {
        return v1.x * v2.x + v1.y * v2.y;
    }
    add(vect, y) {
        if(arguments.length === 1) {
            this.x += vect.x;
            this.y += vect.y;
        }
        else {
            this.x += vect;
            this.y += y;
        }
    }
    sub(vect, y) {
        if(arguments.length === 1) {
            this.x -= vect.x;
            this.y -= vect.y;
        }
        else {
            this.x -= vect;
            this.y -= y;
        }
    }
    mult(scalar) {
        this.x *= scalar;
        this.y *= scalar;
    }
    div(scalar) {
        this.x /= scalar;
        this.y /= scalar;
    }
    mag() {
        return Math.sqrt(this.x * this.x + this.y * this.y);
    }
    normalize(){
        return this.div(this.mag());
    }
    sqrMag() {
        return this.x * this.x + this.y * this.y;
    }
    copy() {
        return new Vect(this.x, this.y);
    }
}
class Vect3 {
    constructor(x, y, z) {
        this.x = x || 0;
        this.y = y || 0;
        this.z = z || 0;
    }
    static get(v) {
        return new Vect3(v.x, v.y, v.z);
    }
    static add(v1, v2) {
        return new Vect3(v1.x + v2.x, v1.y + v2.y, v1.z + v2.z);
    }
    static add3(v1, v2, v3){
        return new Vect3(v1.x + v2.x + v3.x, v1.y + v2.y + v3.y, v1.z + v2.z + v3.z)
    }
    static sub(v1, v2) {
        return new Vect3(v1.x - v2.x, v1.y - v2.y, v1.z - v2.z);
    }
    static mult(v1, s) {
        return new Vect3(v1.x * s, v1.y * s, v1.z*s);
    }
    static div(v1, s) {
        return new Vect3(v1.x / s, v1.y / s, v1.z / s);
    }
    static dist(v1, v2, z1, x2, y2, z2) {
        if(arguments.length === 2) {
            var x = v2.x - v1.x;
            var y = v2.y - v1.y;
            var z = v2.z - v1.z;
            return Math.sqrt(x * x + y * y + z * z);
        }
        else {
            var dx = x2 - v1;
            var dy = y2 - v2;
            var dz = z2 - z1;
            return Math.sqrt(dx * dx + dy * dy + dz * dz);
        }
    }
    static sqrDist(v1, v2, z1, x2, y2, z2) {
        if(arguments.length === 2) {
            var x = v2.x - v1.x;
            var y = v2.y - v1.y;
            var z = v2.z - v1.z;
            return x * x + y * y + z * z;
        }
        else{
            var dx = x2 - v1;
            var dy = y2 - v2;
            var dz = z2 - z1;
            return dx * dx + dy * dy + dz * dz;
        }
    }
    static normalize(v) {
        var mag = v.mag();
        return Vect3.div(v, mag);
    }
    static dot(v1, v2) {
        return v1.x * v2.x + v1.y * v2.y + v1.z * v2.z;
    }
    static cross(v1, v2) {
        var x = v1.y * v2.z - v1.z * v2.y;
        var y = v1.z * v2.x - v1.x * v2.z;
        var z = v1.x * v2.y - v1.y * v2.x;
        return new Vect3(x, y, z);
    }
    static project(v1, v2){
        var v1 = Vect3.normalize(v1);
        var v2 = Vect3.normalize(v2);
        var mag = Vect3.dot(v1,v2);
        return Vect3.mult(v1, mag);
    }
    static lerp(v1, v2, t){
        return new Vect3(lerp(v1.x,v2.x, t),lerp(v1.y,v2.y, t),lerp(v1.z,v2.z, t));
    }
    add(vect, y, z) {
        if(arguments.length === 1) {
            this.x += vect.x;
            this.y += vect.y;
            this.z += vect.z;
        }
        else {
            this.x += vect;
            this.y += y;
            this.z += z;
        }
    }
    sub(vect, y, z) {
        if(arguments.length === 1) {
            this.x -= vect.x;
            this.y -= vect.y;
            this.z -= vect.z;
        }
        else {
            this.x -= vect;
            this.y -= y;
            this.z -= z;
        }
    }
    mult(scalar, y, z) {
        if(arguments.length === 1) {
            this.x *= scalar;
            this.y *= scalar;
            this.z *= scalar;
        }
        else{
            this.x *= scalar;
            this.y *= y;
            this.z *= z;
        }
    }
    div(scalar, y, z) {
        if(arguments.length === 1) {
            this.x /= scalar;
            this.y /= scalar;
            this.z /= scalar;
        }
        else{
            this.x /= scalar;
            this.y /= y;
            this.z /= z;
        }
    }
    dot(vect){
        return Vect3.dot(this, vect);
    }
    cross(vect){
        return Vect3.cross(this, vect);
    }
    mag() {
        return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
    }
    normalize(){
        return this.div(this.mag());
    }
    sqrMag() {
        return this.x * this.x + this.y * this.y + this.z * this.z;
    }
    copy() {
        return new Vect3(this.x, this.y);
    }
    get() {
        return this.copy();
    }
}
class Transform {
    constructor(yaw, pitch, position, scale) {
        this._yaw = yaw || 0;
        this._pitch = pitch || 0;
        this.position = position;
        this.scale = scale || 1;
        this.basis = this.getBasisVectors();
        this.inverseBasis = this.getInverseBasisVectors();
    }

    get yaw() {return this._yaw}
    get pitch() {return this._pitch}

    set yaw(val) {this.updateRot(val, this.pitch);}
    set pitch(val) {this.updateRot(this.yaw, val)}

    updateRot(yaw, pitch) {
        this._yaw = yaw;
        this._pitch = pitch;

        this.basis = this.getBasisVectors();
        this.inverseBasis = this.getInverseBasisVectors();
    }

    toWorldPoint(p) {
        //convert to world point :)
        var basisVect = this.basis;
        return Vect3.add(Vect3.mult(this.transformVector(basisVect, p), this.scale), this.position);//rotation first!!
    }

    toLocalPoint(p) {
        //opposite of toworldpoint
        var basisVect = this.inverseBasis;
        return this.transformVector(basisVect, Vect3.div(Vect3.sub(p, this.position), this.scale));
    }

    getBasisVectors() {
        var ihat_yaw = new Vect3(Math.cos(this.yaw), 0, Math.sin(this.yaw));//1, 0, 0
        var jhat_yaw = new Vect3(0, 1, 0);//doesn't change while yawing (0, 1, 0)
        var khat_yaw = new Vect3(-Math.sin(this.yaw), 0, Math.cos(this.yaw));//0, 0, 1

        var ihat_pitch = new Vect3(1, 0, 0);//1, 0, 0
        var jhat_pitch = new Vect3(0, Math.cos(this.pitch), -Math.sin(this.pitch));//0, 1, 0
        var khat_pitch = new Vect3(0, Math.sin(this.pitch), Math.cos(this.pitch));//0, 0, 1

        //combine the yaw and pitch
        //fancy matrix mult
        var ihat = this.transformVector([ihat_yaw, jhat_yaw, khat_yaw], ihat_pitch);
        var jhat = this.transformVector([ihat_yaw, jhat_yaw, khat_yaw], jhat_pitch);
        var khat = this.transformVector([ihat_yaw, jhat_yaw, khat_yaw], khat_pitch);

        return [ihat, jhat, khat];
    }

    getInverseBasisVectors() {
        var basisVects = this.getBasisVectors();
        var ihatInverse = new Vect3(basisVects[0].x, basisVects[1].x, basisVects[2].x);
        var jhatInverse = new Vect3(basisVects[0].y, basisVects[1].y, basisVects[2].y);
        var khatInverse = new Vect3(basisVects[0].z, basisVects[1].z, basisVects[2].z);

        return [ihatInverse, jhatInverse, khatInverse];
    }

    transformVector([ihat, jhat, khat], p) {
        return Vect3.add(
            Vect3.add(
                Vect3.mult(ihat, p.x),
                Vect3.mult(jhat, p.y)
            ),
            Vect3.mult(khat, p.z)
        );
    }
}