const https = require('https');

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  const params = new URLSearchParams(event.body);
  const type = params.get('type'); // Checks if it's a purchase or app
  const ign = params.get('ign');

  // --- PASTE YOUR DISCORD WEBHOOK URL HERE ---
  const webhookURL = "https://discord.gg/mrekECsqVN";

  let embed;

  if (type === "PURCHASE") {
    // This handles the SHOP notifications
    const item = params.get('item_bought');
    const price = params.get('amount_paid');
    const ref = params.get('ref') || "None provided";

    embed = {
      title: "💰 NEW PURCHASE RECEIVED",
      color: 3066993, // Green
      fields: [
        { name: "Player IGN", value: ign, inline: true },
        { name: "Item", value: item, inline: true },
        { name: "Amount Paid", value: price, inline: true },
        { name: "Reference", value: ref, inline: false }
      ],
      footer: { text: "Check GPay for confirmation!" },
      timestamp: new Date()
    };
  } else {
    // This handles the ADMIN APPLICATIONS
    const discord = params.get('discord');
    const playtime = params.get('playtime_duration');
    const reason = params.get('reason');

    embed = {
      title: "🛡️ New Admin Application",
      color: 3447003, // Blue
      fields: [
        { name: "Minecraft IGN", value: ign, inline: true },
        { name: "Discord", value: discord, inline: true },
        { name: "Playtime", value: playtime, inline: true },
        { name: "Reason", value: reason, inline: false }
      ],
      timestamp: new Date()
    };
  }

  const postData = JSON.stringify({ embeds: [embed] });

  return new Promise((resolve) => {
    const req = https.request(webhookURL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': postData.length,
      },
    }, () => {
      resolve({
        statusCode: 303,
        headers: { "Location": "/index.html?success=true" }
      });
    });
    req.write(postData);
    req.end();
  });
};