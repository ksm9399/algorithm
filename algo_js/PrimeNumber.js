/*
 * 에라토스테네스의 체
 * 자기 자신을 제외한 배수를 지우는 방식으로 소수를 찾는 알고리즘
 * (자연수 1은 소수도 아니고 합성수도 아님)
 */

const isPrime = (num) => {
  // 1부터 입력받은 num까지의 수로 이루어진 배열 생성
  const arr = Array.from({ length: num }, (_, i) => i + 1)

  arr[0] = 0 // 1은 소수가 아니므로 0으로 초기화

  for (let i = 2; i <= num; i++) {
    // i의 초기 값, 이미 지워진 수(0)라면 건너뜀
    if (arr[i-1] === 0) continue

    // i의 배수들을 0으로 지움
    for (let j = i * 2; j <= num; j += i) {
      arr[j-1] = 0
    }
  }

  const primes = arr.filter(n => n !== 0)
  const primesCnt = primes.length

  console.log(primes)
  console.log(`1부터 ${num}까지의 소수 개수: ${primesCnt}개`)
}

isPrime(100)


