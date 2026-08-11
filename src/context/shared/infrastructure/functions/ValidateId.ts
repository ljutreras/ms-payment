import { HttpException, HttpStatus } from "@nestjs/common";
import { ExceededCharacter } from "./ExceededCharacter";

export class ValidateId {
    readonly value: string;

    constructor(value: string) {
        this.value = value;
    };

    static create(value: string): string {
        return new ValidateId(value).validate();
    };

    validate(): string {
        const valueRegex = /^(cus_|sus_)[a-zA-Z0-9_]+$/;
        const result = valueRegex.test(this.value);
        if (!ExceededCharacter.create(this.value, 14)) throw new HttpException(`invalid value '${this.value}', should be max 14 characters`, HttpStatus.BAD_REQUEST);
        if (!result) throw new HttpException(`invalid value '${this.value}', should be in the format cus_forexample or sus_forexample `, HttpStatus.BAD_REQUEST);
        return this.value;
    };
};