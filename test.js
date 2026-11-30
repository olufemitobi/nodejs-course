const test = require("node:test");
const assert = require("node:assert");
const getMonth = require("./getMonth");

test("returns January for 1", () => {
    assert.strictEqual(getMonth(1),"January");
});
test("returns March for 3", () => {
    assert.strictEqual(getMonth(3),"March");
});
test("returns April for 4", () => {
    assert.strictEqual(getMonth(4),"April");
});
test("returns Invalid Input! for 20", () => {
    assert.strictEqual(getMonth(20),"Invalid Input!");
});