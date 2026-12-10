import { TextKind } from '@/domain/TextKindCatalog'
import { TextCounter } from 'glyphalyze'

export type LengthStatus = '👍 ok' | '⚠️ too-short' | '⚠️ too-long'

export interface LengthCheck {
  characters: number
  status: LengthStatus
}

export class TextLengthChecker {
  constructor(private readonly textKind: TextKind) {}

  /**
   * Counts the character in `text` and compares them with the limits of the text kind.
   *
   * @param text - The text to check
   * @returns The character count and whether it is too short, too long, or ok
   */
  check(text: string): LengthCheck {
    const characters = new TextCounter(text).countCharacters()

    return {
      characters,
      status: this.getStatus(characters),
    }
  }

  private getStatus(characters: number): LengthStatus {
    if (characters < this.textKind.minCharacters) {
      return '⚠️ too-short'
    }
    if (characters > this.textKind.maxCharacters) {
      return '⚠️ too-long'
    }
    return '👍 ok'
  }
}
