export class ExceededCharacter {
    readonly value: string;
    readonly max: number;

    constructor(value: string, max: number) {
        this.value = value;
        this.max = max;
    }

    static create(value: string, max: number) {
        return new ExceededCharacter(value, max).validate();
    }

    validate() {
        if (this.value.length > this.max) return false
        return true;
    };
};