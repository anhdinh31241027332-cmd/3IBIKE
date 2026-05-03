const DATABASE_URL = process.env.EXPO_PUBLIC_DATABASE_URL!;

export async function GET() {
    try {
        // Tách URL để lấy host, username, password, database
        const url = new URL(DATABASE_URL);
        const host = url.hostname;
        const database = url.pathname.slice(1);
        const [username, password] = url.username ? [url.username, url.password] : ["", ""];

        const response = await fetch(`https://${host}/sql`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Neon-API-Key": password,
            },
            body: JSON.stringify({
                query: "SELECT * FROM drivers",
                params: [],
            }),
        });

        const data = await response.json();
        return Response.json({ data: data.rows || [] });
    } catch (error) {
        console.error("API Error:", error);
        return Response.json({ data: [] });
    }
}