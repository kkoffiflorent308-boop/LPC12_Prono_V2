
exports.handler = async (event) => {
  const API_KEY = process.env.API_FOOTBALL_KEY;

  const headers = {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*"
  };

  if (!API_KEY) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        error: "Clé API non configurée sur Netlify."
      })
    };
  }

  try {
    const params = event.queryStringParameters || {};
    const query = {};
    query.timezone = "Africa/Abidjan";

    if (params.live === "all") {
      query.live = "all";
    } else if (params.date) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(params.date)) {
        return {
          statusCode: 400,
          headers,
          body: JSON.stringify({ error: "Date invalide. Format attendu : AAAA-MM-JJ." })
        };
      }
      query.date = params.date;
    } else {
      query.date = new Date().toISOString().slice(0, 10);
    }

    if (params.team) {
      if (!/^\d+$/.test(params.team)) {
        return {
          statusCode: 400,
          headers,
          body: JSON.stringify({ error: "Identifiant équipe invalide." })
        };
      }
      query.team = params.team;
    }

    if (params.league) {
      if (!/^\d+$/.test(params.league)) {
        return {
          statusCode: 400,
          headers,
          body: JSON.stringify({ error: "Identifiant championnat invalide." })
        };
      }
      query.league = params.league;
    }

    if (params.season) {
      if (!/^\d{4}$/.test(params.season)) {
        return {
          statusCode: 400,
          headers,
          body: JSON.stringify({ error: "Saison invalide." })
        };
      }
      query.season = params.season;
    }

    const search = new URLSearchParams(query);

    const response = await fetch(
      `https://v3.football.api-sports.io/fixtures?${search}`,
      {
        headers: {
          "x-apisports-key": API_KEY
        }
      }
    );

    const data = await response.json();

    return {
      statusCode: response.status,
      headers,
      body: JSON.stringify(data)
    };

  } catch (error) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        error: "Erreur lors de la récupération des matchs."
      })
    };
  }
};
  
