package algo_java;

public class PrimeNumber {

  public static void main(String[] args) {
    isPrime(100);
  }

  /*
   * 에라토스테네스의 체
   * 자기 자신을 제외한 배수를 지우는 방식으로 소수를 찾는 알고리즘
   * (자연수 1은 소수도 아니고 합성수도 아님)
   */
  public static void isPrime(int number) {
    Integer[] primes = new Integer[number];
    for (int i = 0; i < primes.length; i++) {
      primes[i] = i+1;
    }

    primes[0] = 0; // 1은 소수가 아니므로 0으로 변경

    for (int i = 2; i <= number; i++) {
      // i의 초기 값, 이미 지워진 수(0)라면 건너뜀
      if (primes[i-1] == 0) continue;

      // i의 배수들을 0으로 지움
      for (int j = i * 2; j <= number; j += i) {
        primes[j-1] = 0;
      }
    }

    // 소수 출력
    int primesCnt = 0;
    for (int i = 0; i < primes.length; i++) {
      if (primes[i] != 0) {
        primesCnt++;
        System.out.print(primes[i] + ", ");
      }
    }

    System.out.println("\n소수의 개수: " + primesCnt);
  }
}