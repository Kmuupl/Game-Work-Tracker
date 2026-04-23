const COMPANIES_KEY = "mini-ats-companies";
const APPLICATIONS_KEY = "mini-ats-applications";

export const loadCompanies = () => {
    try {
        const data = localStorage.getItem(COMPANIES_KEY);
        return data ? JSON.parse(data) : null;
    } catch {
        return null;
    }
};

export const saveCompanies = (companies) => {
    localStorage.setItem(COMPANIES_KEY, JSON.stringify(companies));
};

export const loadApplications = () => {
    try {
        const data = localStorage.getItem(APPLICATIONS_KEY);
        return data ? JSON.parse(data) : [];
    } catch {
        return [];
    }
};

export const saveApplications = (applications) => {
    localStorage.setItem(APPLICATIONS_KEY, JSON.stringify(applications));
};