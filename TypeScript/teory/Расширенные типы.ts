/* cspell: disable */

/* 
*/

type TypeIsNumber<T> = T extends number ? 'yes' : 'no';

type Type1 = TypeIsNumber<number> // type Type1 = "yes"
type Type2 = TypeIsNumber<string> // type Type2 = "no"

/////

type TypeBrand = 'bmw' | 'mslaren' | 'mersedes'
type TypePrice = '10000$' | '50000$' | '30000$'

type TypeCar = `${TypeBrand} ${TypePrice}` // type TypeCar = "bmw 10000$" | "bmw 50000$" | "bmw 30000$" | "mslaren 10000$" | ... | "mersedes 30000$"
const car5:TypeCar = 'bmw 50000$'