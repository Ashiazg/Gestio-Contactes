import axios from 'axios'
import type { Contact, Group } from './interfaces'

const API_URL = 'http://localhost:3000'

export const contactApi = {
    async getAll(): Promise<Contact[]> {
        const response = await axios.get<Contact[]>(`${API_URL}/contacts`)
        return response.data
    },

    async create(contact: Partial<Contact>): Promise<Contact> {
        const response = await axios.post<Contact>(`${API_URL}/contacts`, contact)
        return response.data
    },

    async update(id: number, contact: Partial<Contact>): Promise<Contact> {
        const response = await axios.put<Contact>(`${API_URL}/contacts/${id}`, contact)
        return response.data
    },

    async remove(id: number): Promise<void> {
        await axios.delete(`${API_URL}/contacts/${id}`)
    },
}

export const groupApi = {
    async getAll(): Promise<Group[]> {
        const response = await axios.get<Group[]>(`${API_URL}/groups`)
        return response.data
    },

    async create(group: Partial<Group>): Promise<Group> {
        const response = await axios.post<Group>(`${API_URL}/groups`, group)
        return response.data
    },

    async update(id: number, group: Partial<Group>): Promise<Group> {
        const response = await axios.put<Group>(`${API_URL}/groups/${id}`, group)
        return response.data
    },

    async remove(id: number): Promise<void> {
        await axios.delete(`${API_URL}/groups/${id}`)
    },
}
