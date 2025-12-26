const lib = require('../lib');
const db = require('../db');
const mail = require('../mail');

describe('absolute',()=>{
    it("should return a positive number when input is positive", ()=>{
        const result = lib.absolute(1);
        expect(result).toBe(1);
    });

    it("should return a positive number when input is negative", ()=>{
        const result = lib.absolute(-1);
        expect(result).toBe(1);
    });

    it("should return 0 when input is 0", ()=>{
        const result = lib.absolute(0);
        expect(result).toBe(0);
    });
});

describe('greet', ()=>{
    it("should return the greeting message",()=>{
        const result = lib.greet("erfan");
        expect(result).toContain("erfan");
    })
});

describe('getCurrencies',()=>{
    it('should return supported Currencies',()=>{
        const result = lib.getCurrencies();
        expect(result).toEqual(expect.arrayContaining(['USD', 'AUD', 'EUR']));
    });
});

describe('getProduct',()=>{
    it('should return the product with the given id',()=>{
        const result = lib.getProduct(1);
        // expect(result).toEqual({id: 1, price: 10}); must be exactly same object
        // expect(result).toMatchObject({id: 1, price: 10}); have to contain this two properties
        expect(result).toHaveProperty('id', 1); //must have property id with value of 1
    });
});

describe('registerUser',()=>{
    it('should throw if username is falsy',()=>{
        const args = [null, NaN, 0, '', false, undefined];
        args.forEach(a=>{
            expect(()=>lib.registerUser(a)).toThrow();
        });
    });
    
    it('should return a user object if the valid username is passed',()=>{
        const result = lib.registerUser('erfan');
        expect(result).toHaveProperty('username', 'erfan');
        expect(result.id).toBeGreaterThan(0);
    })
});

describe('applyDiscount',()=>{
    it('should apply 10% discount to price when customer point is greater than 10',()=>{
        db.getCustomerSync = function(customerId){
            console.log('fake reading customer');
            return { id: customerId, points: 11 };
        }

        const order = {customerId: 1, totalPrice: 10};
        lib.applyDiscount(order);
        expect(order.totalPrice).toBe(9);
    });
});

describe('notifyCustomer',()=>{
    it('should sent an email to customer', ()=>{
        db.getCustomerSync = jest.fn().mockReturnValue({ email: 'a' });
        mail.send = jest.fn();

        lib.notifyCustomer({customerId: 1});

        expect(mail.send).toHaveBeenCalled();
        expect(mail.send.mock.calls[0][0]).toBe('a');
        expect(mail.send.mock.calls[0][1]).toBe(/order/);
    });
});