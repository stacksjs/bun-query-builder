/**
 * The one conversion from a declared name to the column it is stored in.
 *
 * The migration generator and the ORM each had their own. The generator keeps
 * an acronym together (`apiURL` -> `api_url`) and the ORM split it
 * (`api_u_r_l`), so a model could not write to the table its own migration
 * created. The generator's answer is the one existing databases have, so that
 * is the one kept: changing what this returns renames live columns.
 *
 * `toTableName` in `inflect.ts` deliberately does NOT use this. Every layer,
 * the generator included, already agrees on its per-letter rule for table
 * names (`APIKey` -> `a_p_i_keys`), and switching it would rename live tables.
 *
 * Nothing is imported here, so the browser entry can use it too.
 */

/**
 * Convert a camelCase or PascalCase string to snake_case
 * Examples:
 *   companyName -> company_name
 *   billingEmail -> billing_email
 *   isPersonal -> is_personal
 *   createdAt -> created_at
 *   apiURL     -> api_url
 *   HTMLParser -> html_parser
 *   p256dh     -> p256dh      (one token, not two)
 *   sha256Sum  -> sha256_sum  (a real boundary, on the case change)
 */
export function snakeCase(str: string): string {
  return str
    // Handle acronyms and consecutive uppercase letters
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1_$2')
    // Handle transition from lowercase to uppercase. This already covers every
    // digit-then-uppercase case, which is the only place a digit is next to a
    // word boundary.
    .replace(/([a-z\d])([A-Z])/g, '$1_$2')
    // There used to be a third rule here: `.replace(/(\d)([A-Z])/gi, …)`. The
    // `i` flag made it match a digit followed by a *lowercase* letter, which is
    // never a boundary - `p256dh` is one token, the name the Push API gives a
    // subscription key, and it came out as `p256_dh`. An application's model
    // said `p256dh`, the generated migration said `p256_dh`, and the query that
    // read it back found nothing. Both spellings look plausible and the failure
    // is an empty result rather than an error.
    //
    // Without the flag the rule was redundant with the one above it, so it is
    // gone rather than corrected.
    .toLowerCase()
}

type LowerLetter = 'a' | 'b' | 'c' | 'd' | 'e' | 'f' | 'g' | 'h' | 'i' | 'j' | 'k' | 'l' | 'm' | 'n' | 'o' | 'p' | 'q' | 'r' | 's' | 't' | 'u' | 'v' | 'w' | 'x' | 'y' | 'z'
type UpperLetter = Uppercase<LowerLetter>
type Digit = '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9'

/**
 * `snakeCase` at the type level, one character at a time. `Previous` is the
 * character before `S`: a capital starts a word after a lowercase letter or a
 * digit, and the last capital of a run starts one when a lowercase letter
 * follows it (the `P` of `HTMLParser`).
 */
export type SnakeCase<S extends string, Previous extends string = ''> =
  S extends `${infer C}${infer Rest}`
    ? C extends UpperLetter
      ? Previous extends LowerLetter | Digit
        ? `_${Lowercase<C>}${SnakeCase<Rest, C>}`
        : Previous extends UpperLetter
          ? Rest extends `${LowerLetter}${string}`
            ? `_${Lowercase<C>}${SnakeCase<Rest, C>}`
            : `${Lowercase<C>}${SnakeCase<Rest, C>}`
          : `${Lowercase<C>}${SnakeCase<Rest, C>}`
      : `${Lowercase<C>}${SnakeCase<Rest, C>}`
    : S
