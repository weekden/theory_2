/* cspell: disable */

if (!String.prototype.repeat) {
    String.prototype.repeat = function(count) {
        if (this == null) {
            throw new TypeError('Cannot convert undefined or null to object');
        }
        let str = String(this);
        count = Number(count);

        if (isNaN(count) || count < 0) {
            throw new RangeError('Invalid count value');
        }
        if (count === Infinity) {
            throw new RangeError('Invalid count value');
        }
        count = Math.floor(count);

        if (str.length === 0 || count === 0) {
            return '';
        }

        // Максимальная длина строки, чтобы избежать переполнения
        if (str.length * count >= 1 << 28) {
            throw new RangeError('Repeat count must not overflow maximum string size');
        }

        let result = '';
        let pattern = str;

        while (count > 0) {
            if (count & 1) {
                result += pattern;
            }
            count >>= 1;
            if (count > 0) {
                pattern += pattern;
            }
        }

        return result;
    };
}
