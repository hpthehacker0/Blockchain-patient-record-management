'use strict';

const { Contract } = require('fabric-contract-api');

class MedicalContract extends Contract {

    async createRecord(ctx, recordId, patientId, fileHash, fileName) {

        const exists = await this.recordExists(ctx, recordId);
        if (exists) {
            throw new Error(`Record ${recordId} already exists`);
        }
         
        const timestamp = ctx.stub.getTxTimestamp();
        const createdAt = new Date(timestamp.seconds.low * 1000).toISOString();

        const record = {
            recordId,
            patientId,
            fileHash,
            fileName,
            accessList: [],
            notes: [],
            createdAt
        };

        await ctx.stub.putState(recordId, Buffer.from(JSON.stringify(record)));
        return JSON.stringify(record);
    }

    async readRecord(ctx, recordId) {
        const recordJSON = await ctx.stub.getState(recordId);
        if (!recordJSON || recordJSON.length === 0) {
            throw new Error(`Record ${recordId} does not exist`);
        }
        return recordJSON.toString();
    }

    async requestAccess(ctx, recordId, hospitalId) {

        const recordJSON = await ctx.stub.getState(recordId);
        if (!recordJSON || recordJSON.length === 0) {
            throw new Error(`Record ${recordId} does not exist`);
        }

        const record = JSON.parse(recordJSON.toString());

        record.accessList.push({
            hospitalId,
            status: "requested",
            time: new Date().toISOString()
        });

        await ctx.stub.putState(recordId, Buffer.from(JSON.stringify(record)));
        return JSON.stringify(record);
    }

    async grantAccess(ctx, recordId, hospitalId) {

        const recordJSON = await ctx.stub.getState(recordId);
        const record = JSON.parse(recordJSON.toString());

        record.accessList = record.accessList.map(access => {
            if (access.hospitalId === hospitalId) {
                access.status = "granted";
            }
            return access;
        });

        await ctx.stub.putState(recordId, Buffer.from(JSON.stringify(record)));
        return JSON.stringify(record);
    }

    async revokeAccess(ctx, recordId, hospitalId) {

        const recordJSON = await ctx.stub.getState(recordId);
        const record = JSON.parse(recordJSON.toString());

        record.accessList = record.accessList.map(access => {
            if (access.hospitalId === hospitalId) {
                access.status = "revoked";
            }
            return access;
        });

        await ctx.stub.putState(recordId, Buffer.from(JSON.stringify(record)));
        return JSON.stringify(record);
    }
    async getHistory(ctx, recordId) {

    const iterator = await ctx.stub.getHistoryForKey(recordId);
    const results = [];

    while (true) {
        const res = await iterator.next();

        if (res.value) {
            const tx = {
                txId: res.value.txId,
                timestamp: res.value.timestamp,
                isDelete: res.value.isDelete,
                value: res.value.value.toString('utf8')
            };

            results.push(tx);
        }

        if (res.done) {
            await iterator.close();
            break;
        }
    }

    return JSON.stringify(results);
}


    async addNotes(ctx, recordId, doctorId, note) {

        const recordJSON = await ctx.stub.getState(recordId);
        const record = JSON.parse(recordJSON.toString());

        record.notes.push({
            doctorId,
            note,
            time: new Date().toISOString()
        });

        await ctx.stub.putState(recordId, Buffer.from(JSON.stringify(record)));
        return JSON.stringify(record);
    }

    async recordExists(ctx, recordId) {
        const data = await ctx.stub.getState(recordId);
        return data && data.length > 0;
    }
}

module.exports = MedicalContract;
