const WebSocket = require("./installation").node_modules("ws").ws;
const sysLog = require("./sysLog").log;

const transmit = (arg) => {
  const port =
    arg && typeof arg === "object" && !isNaN(arg.port) ? arg.port : 8080;
  const wss = new WebSocket.Server({ port }, () => {
    sysLog(`WebSocket Server running on ws://localhost:${port}`);
  });
  const clients = new Map();

  wss.on("connection", (ws) => {
    sysLog(`Socket connection secured.`);
    let userId = null;

    ws.on("message", (message) => {
      try {
        const data = JSON.parse(message);

        switch (data.type) {
          case "register":
            userId = data.userId;
            if (userId) {
              clients.set(userId, ws);
              sysLog(`Registered userId: ${userId}`);
            }
            break;

          case "broadcast":
            if (Array.isArray(data.recipients)) {
              data.recipients.forEach((id) => {
                const client = clients.get(id);
                if (client && client.readyState === WebSocket.OPEN) {
                  client.send(
                    JSON.stringify({
                      from: userId,
                      type: "broadcast",
                      message: data.message,
                    })
                  );
                }
              });
            }
            break;

          case "private":
            const recipient = clients.get(data.recipientId);
            if (recipient && recipient.readyState === WebSocket.OPEN) {
              recipient.send(
                JSON.stringify({
                  from: userId,
                  type: "private",
                  message: data.message,
                })
              );
            }
            break;

          default:
            sysLog(`Unknown message type: ${data.type}`);
        }
      } catch (e) {
        sysLog(`Socket Engine Error: ${e.message}`);
      }
    });

    ws.on("close", () => {
      if (userId) {
        clients.delete(userId);
        sysLog(`Connection closed for userId: ${userId}`);
      }
    });
  });

  sysLog(`WebSocket server started on port ${port}`);
};

const recieve = (args) => {
  const dataMsg = {};
  const config = typeof args === "object" ? args : {};
  const url =
    typeof config.url === "string" ? config.url : "ws://localhost:8080";
  const username =
    config.username || `user_${Math.random().toString(36).slice(2)}`;

  const inbox = {};
  let castCount = 0;

  const ws = new WebSocket(url);

  const connect = (onOpen) => {
    ws.on("open", () => {
      ws.send(
        JSON.stringify({
          type: "register",
          userId: username || `user_${Math.random().toString(36).slice(2)}`,
        })
      );
      sysLog(`Connected user [${username}] to WebSocket server at ${url}`);
      if (typeof onOpen === "function") onOpen();
    });

    ws.on("error", (err) => {
      if (err instanceof AggregateError) {
        sysLog(
          `WebSocket AggregateError with ${err.errors.length} inner errors:`
        );
        err.errors.forEach((e, i) => {
          sysLog(`  [${i + 1}] ${e.name}: ${e.message}`);
        });
      } else {
        sysLog(
          `WebSocket error: ${err.name || "Unknown"} - ${err.message || err}`
        );
      }
    });
    ws.on("close", () => {
      sysLog(`Connection closed for user [${username}]`);
    });
  };

  ws.on("message", (message) => {
    try {
      const data = JSON.parse(message);
      inbox[data.from] = {
        type: data.type,
        message: data.message,
      };
      sysLog(`[${data.type.toUpperCase()}] From ${data.from}: ${data.message}`);
      Object.assign(dataMsg, {
        [data.from]: {
          type: data.type,
          to: data.to,
          message: data.message,
        },
      });
    } catch (e) {
      sysLog(`Message parsing failed: ${e.message}`);
    }
  });

  const broadcast = (recipients, message) => {
    if (!Array.isArray(recipients)) return;
    castCount++;
    ws.send(
      JSON.stringify({
        type: "broadcast",
        recipients,
        message,
      })
    );
    sysLog(`Broadcast #${castCount} sent to ${recipients.join(", ")}`);
    return dataMsg;
  };

  const privateMessage = (recipientId, message) => {
    if (typeof recipientId !== "string") return;
    castCount++;
    ws.send(
      JSON.stringify({
        type: "private",
        recipientId,
        message,
      })
    );
    sysLog(`Private message #${castCount} sent to ${recipientId}`);
    return dataMsg;
  };

  return { connect, broadcast, privateMessage, inbox };
};

exports.engine = { transmit, recieve };
