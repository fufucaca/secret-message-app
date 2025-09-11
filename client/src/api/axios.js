import axios from "axios";

const supaBaseUrl = 'https://bxklszdhfhyysdzgcdvu.supabase.co';
const supaBaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ4a2xzemRoZmh5eXNkemdjZHZ1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1Njk3MjMsImV4cCI6MjA3MzE0NTcyM30.VpWLwvpu2iPgWP9nkvumV0YUF9b08slWAv3O7ccIqM0'

const api = axios.create({
    baseURL: `${supaBaseUrl}/rest/v1`, // Rest API
    headers: {
        'apikey': supaBaseKey,
        'Authorization': `Bearer ${supaBaseKey}`
    }
});

export default api;