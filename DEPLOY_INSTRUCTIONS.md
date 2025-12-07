# Deployment Guide

You have successfully created a containerized application.

## 1. Run Locally
To test this on your computer:
```bash
docker-compose up --build
```
Open http://localhost in your browser.

## 2. Deploy to a Linux VPS (DigitalOcean/AWS/Linode)
*Goal: We will copy this folder to the server and run docker-compose.*

### Prerequisites on Server:
1. Rent a VM (Ubuntu 22.04 recommended).
2. Install Docker and Docker Compose on the server.

### Steps:
1. **Transfer Code**:
   From your local machine, run:
   `scp -r ../fullstack-app root@YOUR_SERVER_IP:/root/`

2. **SSH into Server**:
   `ssh root@YOUR_SERVER_IP`

3. **Start the App**:
   ```bash
   cd fullstack-app
   docker-compose up -d --build
   ```

4. **Verify**:
   Visit `http://YOUR_SERVER_IP` in your browser.

## 3. Production Considerations (Senior Level Tips)
1. **Reverse Proxy**: Currently, Nginx inside the frontend container handles traffic on Port 80. In a real environment, you usually run an Nginx instance on the *host* machine to handle SSL (HTTPS) via Let's Encrypt, which then proxies to port 80 of your docker container.
2. **Database Backups**: Map the `postgres_data` volume to a specific path on the host and set up cron jobs to back it up to S3.
3. **Secrets**: Do not commit `.env` files to Git. Create them manually on the server.
