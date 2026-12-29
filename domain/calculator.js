module.exports = function(){
    return Object.freeze({
        sum
    })

    function sum(a, b){
        return a + b
    }
}
