const {expect} = require('chai')
const Calculator = require('./calculator')

describe('Calculator', function(){
    const calculator = Calculator()

    for(const [a, b, expected] of [[2, 4, 6], [-5, 5, 0], [0, -2, -2], [0.25, 0.5, 0.75]]){
        it(`adds ${a} and ${b}`, function(){
            expect(calculator.sum(a, b)).to.equal(expected)
        })
    }
})
