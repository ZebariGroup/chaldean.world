# Hosted Supabase Setup Guide (5 Minutes)

Chaldean World works immediately in **Guest Mode** with zero backend configuration. To enable **user accounts, Google / Email / Magic-Link login, cross-device cloud sync, and the Native Voice Recording Studio**, connect a free Hosted Supabase project:

## 1. Create a Free Supabase Project
1. Go to [supabase.com](https://supabase.com) and create a new project (Free Tier).
2. In **Project Settings → API**, copy:
   - **Project URL** (`VITE_SUPABASE_URL`)
   - **anon public key** (`VITE_SUPABASE_ANON_KEY`)

## 2. Run the Database Schemas
1. Open **SQL Editor** in your Supabase dashboard.
2. Run **`supabase/migrations/001_initial_schema.sql`** (user accounts, progress sync, app audio).
3. Run **`supabase/migrations/002_training_kiosk.sql`** (creates `speaker_profiles`, `training_recordings`, `custom_idioms`, and the `training-audio` cloud storage bucket so your parents can record straight from their phones without passwords!).

## 3. Pull Cloud Recordings Directly onto Your 24 GB GPU PC
Once your parents record words, sentences, and sayings on `chaldean.world`, run this directly on your Blackwell 24 GB PC:

```bash
python voice-lab/pull_cloud_dataset.py --speaker baba
python voice-lab/pull_cloud_dataset.py --speaker yima
```

It downloads every take from Supabase, converts to 24 kHz 16-bit mono WAV, trims silence, normalizes loudness, and writes `metadata.csv` + `idioms_and_sayings.json` ready for F5-TTS fine-tuning!

## 3. Enable Sign-In Methods
In **Authentication → Providers**:
- **Email**: Enabled by default (supports both Email + Password and 1-click Magic Links!).
- **Google** (optional, recommended): Enable Google OAuth and add your site redirect URLs under **Authentication → URL Configuration**:
  - `http://localhost:5173`
  - `https://chaldean.world`

## 4. Add Environment Variables
- **Locally**: Copy `.env.example` to `.env.local` and paste your URL + anon key.
- **On Vercel**: Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in **Project Settings → Environment Variables** and redeploy.

## 5. Grant Yourself Voice Studio Access (Admin Role)
After creating your own account on Chaldean World, promote your account to `admin` (or family/elders to `contributor`) in Supabase **SQL Editor**:

```sql
update public.profiles
set role = 'admin'
where id = (select id from auth.users where email = 'your-email@example.com');
```

Once promoted, visit `/studio` in the app to record and publish authentic Chaldean pronunciations right from your phone or computer!
