const ex = require('../exercise1');
const fizzbuzz = ex.fizzBuzz

describe('fizzbuzz',()=>{
    it('should throw when input was not a number',()=>{
        expect(()=> fizzbuzz('a')).toThrow();
        expect(()=> fizzbuzz(null)).toThrow();
        expect(()=> fizzbuzz(undefined)).toThrow();
        expect(()=> fizzbuzz({})).toThrow();
    });

    it('should return FizzBuzz when input is divisible by 3 and 5', ()=>{
        let result = fizzbuzz(15);
        result = result.toLowerCase();
        expect(result).toBe('fizzbuzz');
    });

    it('shuold return fizz if the input is only divisible by 3', ()=>{
        let result = fizzbuzz(6);
        result = result.toLowerCase();
        expect(result).toBe('fizz');        
    });

    it('shuold return buzz if the input is only divisible by 5', ()=>{
        let result = fizzbuzz(20);
        result = result.toLowerCase();
        expect(result).toBe('buzz');        
    });

    it('shuold return the input if the number isn\'nt divisible by 5 or 3', ()=>{
        let result = fizzbuzz(1);
        expect(result).toBe(1);        
    });
});