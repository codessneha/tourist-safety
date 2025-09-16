# Tourist Safety System - Database Setup Guide

This guide will help you set up the complete database schema in your Supabase project.

## Step 1: Execute the Schema

1. **Go to your Supabase Dashboard**
   - Visit https://supabase.com/dashboard
   - Select your project: `yajauduvswhtohhtqasb`

2. **Open the SQL Editor**
   - Click on "SQL Editor" in the left sidebar
   - Click "New Query"

3. **Execute the Schema**
   - Copy the entire contents of `database/schema.sql`
   - Paste it into the SQL Editor
   - Click "Run" to execute

## Step 2: Verify Tables Created

After running the schema, you should see these tables in your Database section:

### Core Tables:
- ✅ `tourists` - Main user profiles with blockchain integration
- ✅ `location_logs` - Real-time location tracking
- ✅ `geofences` - Geographic boundaries and safety zones
- ✅ `alerts` - Emergency and safety alerts
- ✅ `blockchain_transactions` - Blockchain transaction logs
- ✅ `system_settings` - Application configuration

### Key Features Enabled:
- 🔐 **Row Level Security (RLS)** - Users can only access their own data
- 🔍 **Performance Indexes** - Optimized for real-time queries
- ⚡ **Triggers** - Automatic updates for check-in times
- 🛡️ **Data Privacy** - Only last 4 digits of Aadhar stored
- 🌍 **Geographic Functions** - Distance calculations and polygon checks

## Step 3: Test the Setup

1. **Register a new user** in your app
2. **Check the tourists table** - You should see a new record
3. **Verify RLS policies** - Users should only see their own data

## Step 4: Optional Enhancements

### Add Sample Data (Development Only)
```sql
-- Insert sample geofences
INSERT INTO geofences (name, description, type, geometry, center_lat, center_lng, risk_level, severity) VALUES
('Kaziranga National Park', 'Wildlife sanctuary with elephant corridors', 'wildlife', 
 '{"type": "Polygon", "coordinates": [[[93.1717, 26.5775], [93.2717, 26.5775], [93.2717, 26.6775], [93.1717, 26.6775], [93.1717, 26.5775]]]}',
 26.5775, 93.1717, 3, 'medium'),
('Guwahati Safe Zone', 'Main city safe area', 'safe',
 '{"type": "Polygon", "coordinates": [[[91.7362, 26.1445], [91.8362, 26.1445], [91.8362, 26.2445], [91.7362, 26.2445], [91.7362, 26.1445]]]}',
 26.1445, 91.7362, 1, 'low');
```

### Enable Real-time Subscriptions
```sql
-- Enable real-time for critical tables
ALTER PUBLICATION supabase_realtime ADD TABLE alerts;
ALTER PUBLICATION supabase_realtime ADD TABLE location_logs;
```

## Step 5: Environment Variables

Make sure your `.env` file has the correct Supabase credentials:

```env
EXPO_PUBLIC_SUPABASE_URL=https://yajauduvswhtohhtqasb.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## Step 6: Blockchain Integration (Optional)

If you want to enable blockchain features:

1. **Update system settings** in the database:
```sql
UPDATE system_settings 
SET setting_value = '"your_actual_contract_address"'
WHERE setting_key = 'tourist_id_contract';

UPDATE system_settings 
SET setting_value = '"your_pinata_api_key"'
WHERE setting_key = 'ipfs_api_key';
```

2. **Configure wallet integration** in your app

## Troubleshooting

### Common Issues:

1. **"relation does not exist" errors**
   - Ensure the schema.sql was executed completely
   - Check that all tables were created in the Database section

2. **"permission denied" errors**
   - RLS policies are working correctly
   - Users can only access their own data

3. **Registration fails with "No API key" error**
   - Check your environment variables are loaded correctly
   - Restart your development server after any .env changes

4. **"function does not exist" errors**
   - Make sure extensions are enabled: `uuid-ossp`, `postgis`
   - Re-run the utility functions section of the schema

## Next Steps

After completing the database setup:

1. ✅ Test user registration
2. ✅ Test location tracking
3. ✅ Test geofence alerts
4. 🔄 Implement blockchain features (if needed)
5. 🔄 Add real-time notifications
6. 🔄 Set up backup and monitoring

The database is now properly configured according to the comprehensive schema you provided!