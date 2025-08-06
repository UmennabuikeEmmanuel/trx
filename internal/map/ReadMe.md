POST /customers/register
	•	POST /customers/login
	•	GET /customers/profile (with cookie token)
	•	PUT /customers/address
	•	POST /admins/register
	•	POST /admins/login
	•	GET /admins/dashboard
	•	POST /stores
	•	GET /stores
	•	GET /stores/:id/products
	•	POST /products
	•	GET /products
	•	POST /deliveries
	•	PUT /deliveries/:id/status
	•	PUT /deliveries/:id/location

JSON: {
  "info": {
    "_postman_id": "d64c37fa-f129-4b80-9ab5-123456789abc",
    "name": "Delivery Tracker",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Customer Register",
      "request": {
        "method": "POST",
        "header": [],
        "body": {
          "mode": "raw",
          "raw": "{\n  \"name\": \"John Doe\",\n  \"email\": \"john@example.com\",\n  \"password\": \"123456\",\n  \"phone\": \"555-5555\",\n  \"address\": \"123 Main St, Lagos, Nigeria\"\n}",
          "options": {
            "raw": {
              "language": "json"
            }
          }
        },
        "url": {
          "raw": "http://localhost:5000/customers/register",
          "protocol": "http",
          "host": ["localhost"],
          "port": "5000",
          "path": ["customers", "register"]
        }
      }
    },
    {
      "name": "Customer Login",
      "request": {
        "method": "POST",
        "header": [],
        "body": {
          "mode": "raw",
          "raw": "{\n  \"email\": \"john@example.com\",\n  \"password\": \"123456\"\n}",
          "options": {
            "raw": {
              "language": "json"
            }
          }
        },
        "url": {
          "raw": "http://localhost:5000/customers/login",
          "protocol": "http",
          "host": ["localhost"],
          "port": "5000",
          "path": ["customers", "login"]
        }
      }
    },
    {
      "name": "Admin Register",
      "request": {
        "method": "POST",
        "header": [],
        "body": {
          "mode": "raw",
          "raw": "{\n  \"name\": \"Admin Boss\",\n  \"email\": \"admin@example.com\",\n  \"password\": \"adminpass\"\n}",
          "options": {
            "raw": {
              "language": "json"
            }
          }
        },
        "url": {
          "raw": "http://localhost:5000/admins/register",
          "protocol": "http",
          "host": ["localhost"],
          "port": "5000",
          "path": ["admins", "register"]
        }
      }
    },
    {
      "name": "Admin Login",
      "request": {
        "method": "POST",
        "header": [],
        "body": {
          "mode": "raw",
          "raw": "{\n  \"email\": \"admin@example.com\",\n  \"password\": \"adminpass\"\n}",
          "options": {
            "raw": {
              "language": "json"
            }
          }
        },
        "url": {
          "raw": "http://localhost:5000/admins/login",
          "protocol": "http",
          "host": ["localhost"],
          "port": "5000",
          "path": ["admins", "login"]
        }
      }
    },
    {
      "name": "Create Store",
      "request": {
        "method": "POST",
        "header": [
          {
            "key": "Content-Type",
            "value": "application/json"
          }
        ],
        "body": {
          "mode": "raw",
          "raw": "{\n  \"name\": \"Main Branch\",\n  \"address\": \"1 Awolowo Road, Ikeja, Lagos\",\n  \"products\": []\n}",
          "options": {
            "raw": {
              "language": "json"
            }
          }
        },
        "url": {
          "raw": "http://localhost:5000/stores",
          "protocol": "http",
          "host": ["localhost"],
          "port": "5000",
          "path": ["stores"]
        }
      }
    },
    {
      "name": "Create Product",
      "request": {
        "method": "POST",
        "header": [
          {
            "key": "Content-Type",
            "value": "application/json"
          }
        ],
        "body": {
          "mode": "raw",
          "raw": "{\n  \"name\": \"Product A\",\n  \"description\": \"Top quality\",\n  \"price\": 2500\n}",
          "options": {
            "raw": {
              "language": "json"
            }
          }
        },
        "url": {
          "raw": "http://localhost:5000/products",
          "protocol": "http",
          "host": ["localhost"],
          "port": "5000",
          "path": ["products"]
        }
      }
    },
    {
      "name": "Create Delivery",
      "request": {
        "method": "POST",
        "header": [
          {
            "key": "Content-Type",
            "value": "application/json"
          }
        ],
        "body": {
          "mode": "raw",
          "raw": "{\n  \"customerId\": \"replace_with_customer_id\",\n  \"storeId\": \"replace_with_store_id\",\n  \"driverId\": \"replace_with_admin_id\"\n}",
          "options": {
            "raw": {
              "language": "json"
            }
          }
        },
        "url": {
          "raw": "http://localhost:5000/deliveries",
          "protocol": "http",
          "host": ["localhost"],
          "port": "5000",
          "path": ["deliveries"]
        }
      }
    }
  ]
}