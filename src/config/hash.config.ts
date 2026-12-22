import bcrypt from 'bcrypt'

const SALT_ROUNDS = 10

export default class Hashing {
  async hash(password: string): Promise<string> {
    return await bcrypt.hash(password, SALT_ROUNDS)
  }

  async verify(hash: string, password: string): Promise<boolean> {
    return await bcrypt.compare(password, hash)
  }
}
