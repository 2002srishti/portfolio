# Contact form database setup

The portfolio is a static GitHub Pages site, so it needs a hosted API to persist contact messages. This project uses Supabase. Messages are stored in the `contact_messages` table; anonymous visitors can insert a message but cannot read, update, or delete rows. Review submissions from your Supabase dashboard's **Table Editor** while signed in as the project owner.

## Enable the contact form

1. Create a Supabase project at [supabase.com](https://supabase.com/) and open its **SQL Editor**.
2. Run [`database/migration/V1__create_contact_messages.sql`](database/migration/V1__create_contact_messages.sql) in the SQL Editor. It follows Flyway's versioned migration naming convention and can also be run by Flyway against PostgreSQL.
3. In Supabase **Project Settings → API**, copy the Project URL and the public publishable key (or legacy anon key). Never use a `service_role` or secret key in this website.
4. Put those two public values in `contact-config.js`, replacing `https://YOUR_PROJECT.supabase.co` and `YOUR_SUPABASE_PUBLISHABLE_OR_ANON_KEY`.
5. Publish the updated site to GitHub Pages. Submit a test message, then open **Table Editor → contact_messages** in Supabase to see it.

The public key is expected to be visible in a static website. The SQL migration limits unauthenticated access to inserts, and table data is visible only to you through the Supabase dashboard. The honeypot field filters basic automated submissions; it is not a full anti-spam service. GitHub Pages does not run Flyway; the versioned file is for applying the schema through Supabase SQL Editor or from a PostgreSQL backend configured with Flyway.

Until the project URL and public key are configured, **Submit message** opens a prefilled Gmail draft instead of saving to the database. The **Open email draft** button always opens a draft directly.
