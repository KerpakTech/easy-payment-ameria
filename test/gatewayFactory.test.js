import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import ameriaPackage from '../index.js';

describe('@easy-payment/ameria gateway factory', () => {
    it('requires CLIENT_ID, USERNAME, and PASSWORD', () => {
        assert.throws(() => ameriaPackage.gateway({}), /CLIENT_ID is mandatory/);
        assert.throws(
            () => ameriaPackage.gateway({ CLIENT_ID: 'c' }),
            /USERNAME is mandatory/,
        );
        assert.throws(
            () => ameriaPackage.gateway({ CLIENT_ID: 'c', USERNAME: 'u' }),
            /PASSWORD is mandatory/,
        );
    });

    it('returns a service when credentials are set', () => {
        const service = ameriaPackage.gateway({
            CLIENT_ID: 'client',
            USERNAME: 'user',
            PASSWORD: 'pass',
        });
        assert.ok(service);
        assert.equal(typeof service.freezeOrder, 'function');
        assert.equal(typeof service.depositOrder, 'function');
    });

    it('exports the AMERIA class', () => {
        assert.equal(typeof ameriaPackage.AMERIA, 'function');
    });
});
