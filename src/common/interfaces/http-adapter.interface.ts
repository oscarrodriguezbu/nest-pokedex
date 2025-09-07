
export interface HttpAdapter { //HttpAdapter siempre debe tener un get
    get<T>(url: string): Promise<T>;
}