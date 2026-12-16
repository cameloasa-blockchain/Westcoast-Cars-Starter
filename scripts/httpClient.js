export default class HttpClient {

    baseUrl = 'http://localhost:3000'

    constructor (resource) {
        this.baseUrl += `/${resource}`

    }

    async listAllVehicles () {
        return await this.fetchData(this.baseUrl)
    }

    async findVehicle (id) {
        return await this.fetchData(`${this.baseUrl}/${id}`)

    }

    async fetchData (url) {
        try {
            const response = await fetch(url)
            if(response.ok){
                return await response.json()
            }
        } catch (error) {
            throw new Error (error)
        }
    }
}

