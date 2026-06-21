require("dotenv").config();
const axios = require("axios");

const HUBSPOT_TOKEN = process.env.HUBSPOT_TOKEN;

const body = {
    filterGroups: [],
    properties: ["name", "domain"],
};

async function main() {
    try {
        const response = await axios.post(
            "https://api.hubapi.com/crm/v3/objects/companies/search",
            body,
            {
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${HUBSPOT_TOKEN}`,
                },
            }
        );

        console.log(response.data);
    } catch (error) {
        console.error(error.response ? error.response.data : error.message);
    }
}


main();
