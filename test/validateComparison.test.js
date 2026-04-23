const { expect } = require("chai");
const validateComparison = require("../app/validateComparison");

describe("validateComparison function", function () {
  it("should return 6 when comparing 5 and 6", function () {
    expect(validateComparison(5, 6)).to.equal(6);
  });

  it("should return 4 when comparing 4 and 3", function () {
    expect(validateComparison(4, 3)).to.equal(4);
  });

  it("should return equal message when both numbers are 3", function () {
    expect(validateComparison(3, 3)).to.equal("The amounts are equal");
  });

  it("should validate Value 1 when it is a letter", function () {
    expect(validateComparison("a", 5)).to.equal("Please enter a number in Value 1");
  });

  it("should validate Value 2 when it is a letter", function () {
    expect(validateComparison(5, "a")).to.equal("Please enter a number in Value 2");
  });

  it("should validate Value 1 when it is empty", function () {
    expect(validateComparison("", 5)).to.equal("Please enter a number in Value 1");
  });

  it("should validate Value 2 when it is empty", function () {
    expect(validateComparison(5, "")).to.equal("Please enter a number in Value 2");
  });

  it("should compare -1 and 5", function () {
    expect(validateComparison(-1, 5)).to.equal(5);
  });

  it("should compare +34 and -30", function () {
    expect(validateComparison("+34", -30)).to.equal(34);
  });

  it("should compare -5 and -6", function () {
    expect(validateComparison(-5, -6)).to.equal(-5);
  });

  it("should compare 5 and -1", function () {
    expect(validateComparison(5, -1)).to.equal(5);
  });

  it("should compare 1.5 and 2", function () {
    expect(validateComparison(1.5, 2)).to.equal(2);
  });

  it("should compare 2 and 1.5", function () {
    expect(validateComparison(2, 1.5)).to.equal(2);
  });

  it("should reject fractions like 3/4 in Value 1", function () {
    expect(validateComparison("3/4", 1)).to.equal("Please enter a number in Value 1");
  });

  it("should reject 5b in Value 1", function () {
    expect(validateComparison("5b", 3)).to.equal("Please enter a number in Value 1");
  });

  it("should reject 5b in Value 2", function () {
    expect(validateComparison(3, "5b")).to.equal("Please enter a number in Value 2");
  });
});