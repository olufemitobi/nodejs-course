const test = require("node:test");
const assert = require("node:assert");
const getMonth = require("./getMonth");

test("returns January for 1", () => {
    assert.strictEqual(getMonth(1),"January");
});
test("returns March for 3", () => {
    assert.strictEqual(getMonth(3),"March");
});
test("returns Invalid Input! for 13", () => {
    assert.strictEqual(getMonth(13),"Invalid Input!");
});