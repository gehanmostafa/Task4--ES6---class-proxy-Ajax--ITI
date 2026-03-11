
class Polygon {
    constructor(name, color) {
        if (this.constructor === Polygon) {
            throw new Error("Abstract Class");
        }
        this.name = name;
        this.color = color;
    }


    toString() {
        return `Shape: ${this.name}, Color: ${this.color}`;
    }
}


class Rectangle extends Polygon {
    #width;
    #height;

    constructor(w = 0, h = 0, color = "black", name = "Rectangle") {
        super(name, color);
        this.#width = w;
        this.#height = h;
    }



    getArea() {
        return this.#width * this.#height;
    }

    getPerimeter() {
        return 2 * (this.#width + this.#height);
    }


    toString() {
        return ` Width: ${this.#width}, Height: ${this.#height}, Area: ${this.getArea()}, Perimeter: ${this.getPerimeter()}`;
    }

    draw(ctx, x, y) {
        ctx.fillStyle = this.color;
        ctx.fillRect(x, y, this.#width, this.#height);
        ctx.strokeStyle = "black";
        ctx.strokeRect(x, y, this.#width, this.#height);
    }
}


class Square extends Rectangle {
    constructor(side = 0, color = "black") {

        super(side, side, color, "Square");
    }
}


class Circle extends Polygon {
    #radius;

    constructor(r = 0, color = "black") {
        super("Circle", color);
        this.#radius = r;
    }


    getArea() {
        return (Math.PI * Math.pow(this.#radius, 2)).toFixed(2);
    }

    getPerimeter() {
        return (2 * Math.PI * this.#radius).toFixed(2);
    }

    toString() {
        return ` Radius: ${this.#radius}, Area: ${this.getArea()}, Perimeter: ${this.getPerimeter()}`;
    }

    draw(ctx, x, y) {
        ctx.beginPath();
        ctx.arc(x+this.#radius, y+this.#radius, this.#radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
        ctx.strokeStyle = "black";
        ctx.stroke();
    }
}


const canvas = document.getElementById('myCanvas');

    const ctx = canvas.getContext('2d');

 
    const rect = new Rectangle(120, 70, "red");
    const sq = new Square(80, "blue");
    const circ = new Circle(50, "green");


    console.log(rect.toString());
    console.log(sq.toString());
    console.log(circ.toString());


    rect.draw(ctx, 50, 50);
    sq.draw(ctx, 200, 50);
    circ.draw(ctx, 300 , 50);
