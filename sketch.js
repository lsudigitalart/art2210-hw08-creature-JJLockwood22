    let point1x;
    let point1y;
    let point2x;
    let point2y;
    let point3x;
    let point3y;
    let point4x;
    let point4y;

    let anchorPoint1x;
    let anchorPoint1y;
    let anchorPoint2x;
    let anchorPoint2y;
    let anchorPoint3x;
    let anchorPoint3y;
    let anchorPoint4x;
    let anchorPoint4y;

function setup() {
    createCanvas(800, 800);
        point1x = random(width);
        point1y = random(height);
        point2x = random(width);
        point2y = random(height);
        point3x = random(width);
        point3y = random(height);
        point4x = random(width);
        point4y = random(height);

        anchorPoint1x = random(width);
        anchorPoint1y = random(height);
        anchorPoint2x = random(width);
        anchorPoint2y = random(height);
        anchorPoint3x = random(width);
        anchorPoint3y = random(height);
        anchorPoint4x = random(width);
        anchorPoint4y = random(height);

        background(random(255));
        stroke(random(255));
        strokeWeight(random(10));
        noFill();
}

function draw() {
    // background (200);
    drawWorm();
}

function drawWorm() {
    curve(anchorPoint1x, anchorPoint1y, 
        point1x, point1y, 
        point2x, point2y, 
        anchorPoint2x, anchorPoint2y);
    curve(anchorPoint2x, anchorPoint2y, 
        point2x, point2y, 
        point3x, point3y, 
        anchorPoint3x, anchorPoint3y);
    curve(anchorPoint3x, anchorPoint3y, 
        point3x, point3y, 
        point4x, point4y, 
        anchorPoint4x, anchorPoint4y);
}