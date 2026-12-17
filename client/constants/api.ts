

export const API = {
    signup: "http://localhost:4000/api/v1/auth/signup",
    login: "http://localhost:4000/api/v1/auth/login",
    // inventory: "http://localhost:4000/api/v1/mess/updatestock"
    inventory: "/api/mess/putstock",
    getInventory: "/api/mess/getStock",
    addItems: "/api/mess/addItem",
    addConsumption: "/api/mess/addConsumption",
    purchaseStock: "/api/mess/purchaseStock",
    feedback: "/api/mess/feedback",
    recciSave: "/api/recci/save",
    recciGetAll: "/api/recci/getAll",
    recciGetById: "/api/recci/getById",
    getAllTrips: "/api/getAllTrips",
    mcp: "/api/mcp",
    createMenu: "/api/cafe/createMenu",
    getMenu: "/api/cafe/getMenu",
    addMenuItem: "/api/cafe/addItem",
    editMenuItem: "/api/cafe/editItem",
    deleteMenuItem: "/api/cafe/deleteItem",
    createOrder: "/api/cafe/createOrder",
    getOrders: "/api/cafe/getOrders",
    editOrder: "/api/cafe/editOrder"
}
