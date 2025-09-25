import express from "express";
import cors from "cors";
import fetch from "node-fetch";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PROXY_SERVER_PORT || 3001;

// Enable CORS for all routes
app.use(cors());
app.use(express.json());

// Proxy endpoint for Travzilla API
app.post("/api/hotel-search", async (req, res) => {
  try {
    console.log("📤 Proxying request to Travzilla API...");
    console.log("📋 Request body:", JSON.stringify(req.body, null, 2));

    const apiUrl =
      // process.env.API_BASE_URL ||
      "http://api.travzillapro.com/HotelServiceRest";
    // const username = process.env.API_USERNAME;
    const username = "MS|GenX";
    // const password = process.env.API_PASSWORD;
    const password = "GenX@123";
    console.log(username);
    console.log(password);

    if (!username || !password) {
      throw new Error(
        "API credentials not configured. Please set API_USERNAME and API_PASSWORD in .env file"
      );
    }

    const response = await fetch(`${apiUrl}/Search`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization:
          "Basic " + Buffer.from(`${username}:${password}`).toString("base64"),
        Accept: "application/json",
      },
      body: JSON.stringify(req.body),
    });

    console.log("📥 Travzilla response status:", response.status);

    if (!response.ok) {
      throw new Error(
        `Travzilla API error: ${response.status} ${response.statusText}`
      );
    }

    const data = await response.json();
    console.log("✅ Travzilla response:", data);

    // Handle null response (no hotels found)
    if (data === null || data === undefined) {
      console.log("📭 No hotels found for this search");
      return res.json({
        Status: {
          Code: "201",
          Description: "No hotels found",
        },
        HotelResult: [],
      });
    }

    res.json(data);
  } catch (error) {
    console.error("❌ Proxy error:", error);
    res.status(500).json({
      error: "Proxy error",
      message: error.message,
    });
  }
});

// Hotel details endpoint
app.post("/api/hotel-details", async (req, res) => {
  try {
    console.log("📤 Proxying hotel details request to Travzilla API...");
    console.log("📋 Request body:", JSON.stringify(req.body, null, 2));

    const apiUrl =
      process.env.API_BASE_URL ||
      "http://api.travzillapro.com/HotelServiceRest";
    const username = "MS|GenX";
    // const password = process.env.API_PASSWORD;
    const password = "GenX@123";

    if (!username || !password) {
      throw new Error(
        "API credentials not configured. Please set API_USERNAME and API_PASSWORD in .env file"
      );
    }

    const response = await fetch(`${apiUrl}/Hoteldetails`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization:
          "Basic " + Buffer.from(`${username}:${password}`).toString("base64"),
        Accept: "application/json",
      },
      body: JSON.stringify(req.body),
    });

    console.log("📥 Travzilla hotel details response status:", response.status);

    if (!response.ok) {
      throw new Error(
        `Travzilla API error: ${response.status} ${response.statusText}`
      );
    }

    const data = await response.json();
    console.log("✅ Travzilla hotel details response:", data);

    res.json(data);
  } catch (error) {
    console.error("❌ Hotel details proxy error:", error);
    res.status(500).json({
      error: "Hotel details proxy error",
      message: error.message,
    });
  }
});

// Hotel Prebook endpoint
app.post("/api/hotel-prebook", async (req, res) => {
  try {
    console.log("🔒 Proxying hotel prebook request to Travzilla API...");
    console.log("📋 Request body:", JSON.stringify(req.body, null, 2));

    const apiUrl =
      process.env.API_BASE_URL ||
      "http://api.travzillapro.com/HotelServiceRest";
    const username = "MS|GenX";
    const password = "GenX@123";

    if (!username || !password) {
      throw new Error(
        "API credentials not configured. Please set API_USERNAME and API_PASSWORD in .env file"
      );
    }

    const response = await fetch(`${apiUrl}/Prebook`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization:
          "Basic " + Buffer.from(`${username}:${password}`).toString("base64"),
        Accept: "application/json",
      },
      body: JSON.stringify(req.body),
    });

    console.log("📥 Travzilla prebook response status:", response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error("❌ Travzilla prebook API error:", errorText);
      throw new Error(
        `Travzilla Prebook API error: ${response.status} ${response.statusText}`
      );
    }

    const data = await response.json();
    console.log("✅ Travzilla prebook response:", data);

    // Handle null response
    if (data === null || data === undefined) {
      console.log("📭 No prebook response received");
      return res.json({
        Status: {
          Code: "400",
          Description: "No prebook response received",
        },
      });
    }

    res.json(data);
  } catch (error) {
    console.error("❌ Hotel prebook proxy error:", error);
    res.status(500).json({
      error: "Hotel prebook proxy error",
      message: error.message,
    });
  }
});

// Hotel Book endpoint
app.post("/api/hotel-book", async (req, res) => {
  try {
    console.log("📝 Proxying hotel book request to Travzilla API...");
    console.log("📋 Request body:", JSON.stringify(req.body, null, 2));

    const apiUrl =
      process.env.API_BASE_URL ||
      "http://api.travzillapro.com/HotelServiceRest";
    const username = "MS|GenX";
    const password = "GenX@123";

    if (!username || !password) {
      throw new Error(
        "API credentials not configured. Please set API_USERNAME and API_PASSWORD in .env file"
      );
    }

    const response = await fetch(`${apiUrl}/Book`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization:
          "Basic " + Buffer.from(`${username}:${password}`).toString("base64"),
        Accept: "application/json",
      },
      body: JSON.stringify(req.body),
    });

    console.log("📥 Travzilla book response status:", response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error("❌ Travzilla book API error:", errorText);
      throw new Error(
        `Travzilla Book API error: ${response.status} ${response.statusText}`
      );
    }

    const data = await response.json();
    console.log("✅ Travzilla book response:", data);

    // Handle null response
    if (data === null || data === undefined) {
      console.log("📭 No book response received");
      return res.json({
        Status: {
          Code: "400",
          Description: "No book response received",
        },
      });
    }

    res.json(data);
  } catch (error) {
    console.error("❌ Hotel book proxy error:", error);
    res.status(500).json({
      error: "Hotel book proxy error",
      message: error.message,
    });
  }
});

// Hotel Room endpoint
app.post('/api/hotel-room', async (req, res) => {
  try {
    console.log('🏨 Proxying hotel room request to Travzilla API...');
    console.log('📋 Request body:', JSON.stringify(req.body, null, 2));
    
    const apiUrl = process.env.API_BASE_URL || 'http://api.travzillapro.com/HotelServiceRest';
    const username = "MS|GenX";
    const password = "GenX@123";
    
    if (!username || !password) {
      throw new Error('API credentials not configured. Please set API_USERNAME and API_PASSWORD in .env file');
    }
    
    const response = await fetch(`${apiUrl}/HotelRoom`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Basic ' + Buffer.from(`${username}:${password}`).toString('base64'),
        'Accept': 'application/json',
      },
      body: JSON.stringify(req.body),
    });

    console.log('📥 Travzilla hotel room response status:', response.status);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error('❌ Travzilla hotel room API error:', errorText);
      throw new Error(`Travzilla Hotel Room API error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    console.log('✅ Travzilla hotel room response:', data);
    
    res.json(data);
  } catch (error) {
    console.error('❌ Hotel room proxy error:', error);
    res.status(500).json({ 
      error: 'Hotel room proxy error', 
      message: error.message 
    });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Proxy server running on http://localhost:${PORT}`);
  console.log(`📡 Proxying Travzilla API calls...`);
});
