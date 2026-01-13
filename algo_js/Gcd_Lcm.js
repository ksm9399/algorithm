/**
 * [유클리드 호제법]
 * x, y의 최대공약수 = y, r의 최대공약수와 같다
 * 즉, x값에는 y값을 대입하고 y값에는 r값을 대입하다보면 언젠가는 r이 0이 되는데 이때 y값에 있는 값이 최대공약수
 *
 * 최소 공배수
 * x와 y의 최소 공배수는 `x * y / 최대공약수`를 나눈 것과 같다
 *
 * 최대 공약수 : gcd - Greatest Common Divisor
 * 최소 공배수 : lcm - Least Common Multiple
 */

const gcd = (x, y) => {

  if (y === 0) {
    return x
  }
  else {
    let r = x % y
    return gcd(y, r)
  }
}

const lcm = (x, y) => {
  return x * y / gcd(x, y)
}

const gcdValue = gcd(42, 28)
const lcmValue = lcm(42, 28)

console.log(`최대 공약수 : ${gcdValue}`)
console.log(`최소 공배수 : ${lcmValue}`)