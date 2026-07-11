/* ==========================================
   Green Autos
   Vendor Utilities
   ========================================== */

function normalizeValue(value) {
    return String(value || "").trim().toLowerCase();
}

function getCurrentUser() {
    return JSON.parse(localStorage.getItem("currentUser")) || {};
}

function getVendorsList() {
    return JSON.parse(localStorage.getItem("vendors")) || [];
}

function getCurrentVendorRecord() {
    const user = getCurrentUser();
    if (!user || user.role !== "vendor") {
        return null;
    }

    const vendors = getVendorsList();
    if (vendors.length === 0) {
        return null;
    }

    const normalizedName = normalizeValue(user.name);
    const normalizedEmail = normalizeValue(user.email);
    const normalizedPhone = normalizeValue(user.phone);
    const userVendorId = String(user.vendorId || user.id || "");

    const directMatch = vendors.find(vendor =>
        String(vendor.id) === userVendorId ||
        String(vendor.vendorId || "") === userVendorId
    );

    if (directMatch) {
        return directMatch;
    }

    if (normalizedEmail) {
        const emailMatch = vendors.find(vendor => normalizeValue(vendor.email) === normalizedEmail);
        if (emailMatch) {
            return emailMatch;
        }
    }

    if (normalizedPhone) {
        const phoneMatch = vendors.find(vendor => normalizeValue(vendor.phone) === normalizedPhone);
        if (phoneMatch) {
            return phoneMatch;
        }
    }

    if (normalizedName) {
        const nameMatch = vendors.find(vendor => normalizeValue(vendor.name) === normalizedName);
        if (nameMatch) {
            return nameMatch;
        }
    }

    if (vendors.length === 1) {
        return vendors[0];
    }

    return null;
}

function getCurrentVendorId() {
    const vendor = getCurrentVendorRecord();
    if (vendor) {
        return vendor.id;
    }

    const user = getCurrentUser();
    return user.vendorId || user.id || null;
}

function getVendorVehicles() {
    const vendorId = getCurrentVendorId();
    const vehicles = JSON.parse(localStorage.getItem("vehicles")) || [];
    if (vendorId == null) {
        return [];
    }
    return vehicles.filter(vehicle => String(vehicle.vendorId) === String(vendorId));
}

function getVendorVehicleIds() {
    return getVendorVehicles().map(vehicle => String(vehicle.id));
}

function getFleetVehicles() {
    return JSON.parse(localStorage.getItem("fleetVehicles")) || [];
}

function getVehicleByReference(reference) {
    const vehicles = JSON.parse(localStorage.getItem("vehicles")) || [];
    const fleetVehicles = getFleetVehicles();
    const value = normalizeValue(reference);

    if (value === "") {
        return null;
    }

    const directVehicle = vehicles.find(vehicle =>
        String(vehicle.id) === value ||
        normalizeValue(vehicle.name) === value ||
        normalizeValue(vehicle.number) === value ||
        normalizeValue(vehicle.model) === value
    );

    if (directVehicle) {
        return directVehicle;
    }

    const directFleet = fleetVehicles.find(vehicle =>
        String(vehicle.id) === value ||
        normalizeValue(vehicle.name) === value ||
        normalizeValue(vehicle.number) === value ||
        normalizeValue(vehicle.model) === value
    );

    if (directFleet) {
        return directFleet;
    }

    if (/^\d+$/.test(value)) {
        const index = Number(value);
        if (fleetVehicles[index]) {
            return fleetVehicles[index];
        }
        if (vehicles[index]) {
            return vehicles[index];
        }
    }

    return null;
}

function resolveMaintenanceVehicleId(record) {
    if (!record) {
        return null;
    }

    if (record.vehicleId !== undefined && record.vehicleId !== null) {
        return String(record.vehicleId);
    }

    const candidate = getVehicleByReference(record.vehicle || record.vehicleName);
    return candidate ? String(candidate.id) : null;
}

function getVehicleDisplayName(reference) {
    const vehicle = getVehicleByReference(reference);
    if (!vehicle) {
        return String(reference || "-");
    }

    return vehicle.name || vehicle.vehicleName || vehicle.number || vehicle.model || "Vehicle";
}

function getFleetVehicleIndexFromVehicle(vehicle) {
    if (!vehicle) {
        return null;
    }

    const fleetVehicles = getFleetVehicles();
    const index = fleetVehicles.findIndex(item =>
        String(item.id) === String(vehicle.id) ||
        normalizeValue(item.name) === normalizeValue(vehicle.name) ||
        normalizeValue(item.number) === normalizeValue(vehicle.number)
    );

    return index >= 0 ? index : null;
}

function resolveCollectionVehicleId(collection) {
    if (!collection) {
        return null;
    }

    if (collection.vehicleId) {
        return collection.vehicleId;
    }

    return resolveMaintenanceVehicleId(collection);
}

function isCollectionAssignedToVendor(collection) {
    const vendorId = getCurrentVendorId();
    if (!vendorId) {
        return false;
    }

    if (String(collection.vendorId || "") === String(vendorId)) {
        return true;
    }

    const collectionVehicleId = resolveCollectionVehicleId(collection);
    const vendorIds = getVendorVehicleIds();

    if (collectionVehicleId && vendorIds.includes(collectionVehicleId)) {
        return true;
    }

    const vehicleText = normalizeValue(collection.vehicle);
    if (!vehicleText) {
        return false;
    }

    return getVendorVehicles().some(vehicle =>
        [vehicle.name, vehicle.number, vehicle.model].some(value =>
            normalizeValue(value) === vehicleText
        )
    );
}

function isMaintenanceForVendor(record) {
    const vendorId = getCurrentVendorId();
    if (!vendorId) {
        return false;
    }

    if (String(record.vendorId || "") === String(vendorId) || String(record.vendorId || "") === String(getCurrentUser().id)) {
        return true;
    }

    const vehicleId = resolveMaintenanceVehicleId(record);
    return vehicleId != null && getVendorVehicleIds().includes(vehicleId);
}
