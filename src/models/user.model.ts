export interface UserModel {
    userId: number,
    ime: string,
    prezime: string,
    email: string,
    password: string,
    createdAt: Date,
    updatedAt: Date,
    deletedAt: Date
}