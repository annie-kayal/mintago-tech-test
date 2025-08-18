export const DEFAULT_RETIREMENT_AGE = "65"
export const ASSUMED_USER_LIVE_TILL = 81
export const ASSUMED_USER_AGE = 25
  export const ageLabels = Array.from({ length: ASSUMED_USER_LIVE_TILL }, (_num: number, index) => {
        const age = index + 1;

        if (age >= ASSUMED_USER_AGE) {
          return age;
        }
      }).filter((age) => !!age)