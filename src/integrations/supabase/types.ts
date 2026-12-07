export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      achievements: {
        Row: {
          category: Database["public"]["Enums"]["achievement_category"]
          created_at: string
          description: string | null
          icon_name: string
          id: string
          is_active: boolean
          name: string
          rarity: Database["public"]["Enums"]["achievement_rarity"]
          trigger_type: Database["public"]["Enums"]["achievement_trigger"]
          trigger_value: NonNullable<Json>
          xp_reward: number
        }
        ComputedFields: never
        Insert: {
          category?: Database["public"]["Enums"]["achievement_category"]
          created_at?: string
          description?: string | null
          icon_name?: string
          id?: string
          is_active?: boolean
          name: string
          rarity?: Database["public"]["Enums"]["achievement_rarity"]
          trigger_type: Database["public"]["Enums"]["achievement_trigger"]
          trigger_value?: NonNullable<Json>
          xp_reward?: number
        }
        Update: {
          category?: Database["public"]["Enums"]["achievement_category"]
          created_at?: string
          description?: string | null
          icon_name?: string
          id?: string
          is_active?: boolean
          name?: string
          rarity?: Database["public"]["Enums"]["achievement_rarity"]
          trigger_type?: Database["public"]["Enums"]["achievement_trigger"]
          trigger_value?: NonNullable<Json>
          xp_reward?: number
        }
        Relationships: []
      }
      ai_model_configs: {
        Row: {
          api_key_encrypted: string | null
          created_at: string
          display_name: string
          id: string
          is_default: boolean
          is_enabled: boolean
          max_tokens: number
          model_id: string
          provider: string
          updated_at: string
          use_for: string[]
        }
        ComputedFields: never
        Insert: {
          api_key_encrypted?: string | null
          created_at?: string
          display_name: string
          id?: string
          is_default?: boolean
          is_enabled?: boolean
          max_tokens?: number
          model_id: string
          provider: string
          updated_at?: string
          use_for?: string[]
        }
        Update: {
          api_key_encrypted?: string | null
          created_at?: string
          display_name?: string
          id?: string
          is_default?: boolean
          is_enabled?: boolean
          max_tokens?: number
          model_id?: string
          provider?: string
          updated_at?: string
          use_for?: string[]
        }
        Relationships: []
      }
      ai_persona_configs: {
        Row: {
          context_type: string
          created_at: string
          id: string
          is_active: boolean
          model_override: string | null
          notebook_url: string | null
          persona_name: string
          system_prompt: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          context_type: string
          created_at?: string
          id?: string
          is_active?: boolean
          model_override?: string | null
          notebook_url?: string | null
          persona_name: string
          system_prompt: string
          updated_at?: string
        }
        Update: {
          context_type?: string
          created_at?: string
          id?: string
          is_active?: boolean
          model_override?: string | null
          notebook_url?: string | null
          persona_name?: string
          system_prompt?: string
          updated_at?: string
        }
        Relationships: []
      }
      ai_platform_settings: {
        Row: {
          key: string
          updated_at: string
          updated_by: string | null
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          key: string
          updated_at?: string
          updated_by?: string | null
          value?: NonNullable<Json>
        }
        Update: {
          key?: string
          updated_at?: string
          updated_by?: string | null
          value?: NonNullable<Json>
        }
        Relationships: []
      }
      application_disciplines: {
        Row: {
          application_id: string
          discipline_id: string
          is_primary: boolean
        }
        ComputedFields: never
        Insert: {
          application_id: string
          discipline_id: string
          is_primary?: boolean
        }
        Update: {
          application_id?: string
          discipline_id?: string
          is_primary?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "application_disciplines_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "applications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "application_disciplines_discipline_id_fkey"
            columns: ["discipline_id"]
            isOneToOne: false
            referencedRelation: "disciplines"
            referencedColumns: ["id"]
          },
        ]
      }
      applications: {
        Row: {
          accent_color: string | null
          access_terms: string
          created_at: string
          description: string | null
          featured: boolean
          hero_image_url: string | null
          id: string
          in_academy_path: string | null
          key: string
          launch_type: string
          launch_url: string | null
          legacy_urls: string[]
          name: string
          program_id: string | null
          shared_services: NonNullable<Json>
          short_name: string | null
          sort_order: number
          status: string
          tagline: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          accent_color?: string | null
          access_terms?: string
          created_at?: string
          description?: string | null
          featured?: boolean
          hero_image_url?: string | null
          id?: string
          in_academy_path?: string | null
          key: string
          launch_type?: string
          launch_url?: string | null
          legacy_urls?: string[]
          name: string
          program_id?: string | null
          shared_services?: NonNullable<Json>
          short_name?: string | null
          sort_order?: number
          status?: string
          tagline?: string | null
          updated_at?: string
        }
        Update: {
          accent_color?: string | null
          access_terms?: string
          created_at?: string
          description?: string | null
          featured?: boolean
          hero_image_url?: string | null
          id?: string
          in_academy_path?: string | null
          key?: string
          launch_type?: string
          launch_url?: string | null
          legacy_urls?: string[]
          name?: string
          program_id?: string | null
          shared_services?: NonNullable<Json>
          short_name?: string | null
          sort_order?: number
          status?: string
          tagline?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "applications_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
        ]
      }
      assessment_criteria: {
        Row: {
          created_at: string
          criterion_key: string
          criterion_text: string
          guidance_for_reviewer: string | null
          id: string
          is_active: boolean
          is_gating: boolean
          order_index: number
          requirement_id: string
          updated_at: string
          weight: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          criterion_key: string
          criterion_text: string
          guidance_for_reviewer?: string | null
          id?: string
          is_active?: boolean
          is_gating?: boolean
          order_index?: number
          requirement_id: string
          updated_at?: string
          weight?: number
        }
        Update: {
          created_at?: string
          criterion_key?: string
          criterion_text?: string
          guidance_for_reviewer?: string | null
          id?: string
          is_active?: boolean
          is_gating?: boolean
          order_index?: number
          requirement_id?: string
          updated_at?: string
          weight?: number
        }
        Relationships: [
          {
            foreignKeyName: "assessment_criteria_requirement_id_fkey"
            columns: ["requirement_id"]
            isOneToOne: false
            referencedRelation: "work_order_task_evidence_requirements"
            referencedColumns: ["id"]
          },
        ]
      }
      assessment_results: {
        Row: {
          artifact_requirement_id: string
          created_at: string
          criterion_id: string
          evidence_quality: Database["public"]["Enums"]["evidence_quality"]
          id: string
          outcome: Database["public"]["Enums"]["assessment_outcome"]
          reviewed_at: string
          reviewer_id: string
          reviewer_note: string | null
          subject_user_id: string | null
          tenant_id: string | null
        }
        ComputedFields: never
        Insert: {
          artifact_requirement_id: string
          created_at?: string
          criterion_id: string
          evidence_quality: Database["public"]["Enums"]["evidence_quality"]
          id?: string
          outcome: Database["public"]["Enums"]["assessment_outcome"]
          reviewed_at?: string
          reviewer_id: string
          reviewer_note?: string | null
          subject_user_id?: string | null
          tenant_id?: string | null
        }
        Update: {
          artifact_requirement_id?: string
          created_at?: string
          criterion_id?: string
          evidence_quality?: Database["public"]["Enums"]["evidence_quality"]
          id?: string
          outcome?: Database["public"]["Enums"]["assessment_outcome"]
          reviewed_at?: string
          reviewer_id?: string
          reviewer_note?: string | null
          subject_user_id?: string | null
          tenant_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "assessment_results_artifact_requirement_id_fkey"
            columns: ["artifact_requirement_id"]
            isOneToOne: false
            referencedRelation: "evidence_artifact_requirements"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assessment_results_criterion_id_fkey"
            columns: ["criterion_id"]
            isOneToOne: false
            referencedRelation: "assessment_criteria"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assessment_results_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "public_communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assessment_results_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      authorized_apps: {
        Row: {
          allowed_origins: string[]
          api_key_hash: string
          app_name: string
          app_slug: string
          can_issue_credentials: boolean
          can_read_catalog: boolean
          can_read_credentials: boolean
          can_submit_courses: boolean
          can_submit_packages: boolean
          catalog_include_descendants: boolean
          catalog_tenant_id: string | null
          created_at: string
          credential_types_allowed: string[]
          id: string
          is_active: boolean
          owner_id: string | null
          tenant_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          allowed_origins?: string[]
          api_key_hash: string
          app_name: string
          app_slug: string
          can_issue_credentials?: boolean
          can_read_catalog?: boolean
          can_read_credentials?: boolean
          can_submit_courses?: boolean
          can_submit_packages?: boolean
          catalog_include_descendants?: boolean
          catalog_tenant_id?: string | null
          created_at?: string
          credential_types_allowed?: string[]
          id?: string
          is_active?: boolean
          owner_id?: string | null
          tenant_id?: string | null
          updated_at?: string
        }
        Update: {
          allowed_origins?: string[]
          api_key_hash?: string
          app_name?: string
          app_slug?: string
          can_issue_credentials?: boolean
          can_read_catalog?: boolean
          can_read_credentials?: boolean
          can_submit_courses?: boolean
          can_submit_packages?: boolean
          catalog_include_descendants?: boolean
          catalog_tenant_id?: string | null
          created_at?: string
          credential_types_allowed?: string[]
          id?: string
          is_active?: boolean
          owner_id?: string | null
          tenant_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "authorized_apps_catalog_tenant_id_fkey"
            columns: ["catalog_tenant_id"]
            isOneToOne: false
            referencedRelation: "public_communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "authorized_apps_catalog_tenant_id_fkey"
            columns: ["catalog_tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "authorized_apps_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "public_communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "authorized_apps_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      badges: {
        Row: {
          accent_color: string
          category: string
          created_at: string
          description: string | null
          game_title: Database["public"]["Enums"]["game_title"] | null
          icon_name: string
          id: string
          name: string
          requirement_type: string
          requirement_value: number
        }
        ComputedFields: never
        Insert: {
          accent_color?: string
          category?: string
          created_at?: string
          description?: string | null
          game_title?: Database["public"]["Enums"]["game_title"] | null
          icon_name: string
          id?: string
          name: string
          requirement_type: string
          requirement_value?: number
        }
        Update: {
          accent_color?: string
          category?: string
          created_at?: string
          description?: string | null
          game_title?: Database["public"]["Enums"]["game_title"] | null
          icon_name?: string
          id?: string
          name?: string
          requirement_type?: string
          requirement_value?: number
        }
        Relationships: []
      }
      breakroom_identity: {
        Row: {
          breakroom_user_id: number | null
          breakroom_username: string
          created_at: string
          id: string
          tenant_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          breakroom_user_id?: number | null
          breakroom_username: string
          created_at?: string
          id?: string
          tenant_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          breakroom_user_id?: number | null
          breakroom_username?: string
          created_at?: string
          id?: string
          tenant_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "breakroom_identity_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "public_communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "breakroom_identity_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "breakroom_identity_user_id_profiles_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      breakroom_sync_attempts: {
        Row: {
          attempt_count: number
          bbw_result: string | null
          breakroom_quiz_id: number
          breakroom_user_id: number
          created_at: string
          fgn_result: string | null
          fgn_user_id: string
          id: string
          last_attempt_at: string
          metadata: Json | null
          sync_outcome: string
        }
        ComputedFields: never
        Insert: {
          attempt_count?: number
          bbw_result?: string | null
          breakroom_quiz_id: number
          breakroom_user_id: number
          created_at?: string
          fgn_result?: string | null
          fgn_user_id: string
          id?: string
          last_attempt_at?: string
          metadata?: Json | null
          sync_outcome: string
        }
        Update: {
          attempt_count?: number
          bbw_result?: string | null
          breakroom_quiz_id?: number
          breakroom_user_id?: number
          created_at?: string
          fgn_result?: string | null
          fgn_user_id?: string
          id?: string
          last_attempt_at?: string
          metadata?: Json | null
          sync_outcome?: string
        }
        Relationships: []
      }
      canonical_skills: {
        Row: {
          classification: Database["public"]["Enums"]["skill_classification"]
          created_at: string
          description: string | null
          domain: string | null
          id: string
          provenance: NonNullable<Json>
          record_version: number
          review_note: string | null
          skill_key: string
          skill_name: string
          status: string
          updated_at: string
          version: number
        }
        ComputedFields: never
        Insert: {
          classification?: Database["public"]["Enums"]["skill_classification"]
          created_at?: string
          description?: string | null
          domain?: string | null
          id?: string
          provenance?: NonNullable<Json>
          record_version?: number
          review_note?: string | null
          skill_key: string
          skill_name: string
          status?: string
          updated_at?: string
          version?: number
        }
        Update: {
          classification?: Database["public"]["Enums"]["skill_classification"]
          created_at?: string
          description?: string | null
          domain?: string | null
          id?: string
          provenance?: NonNullable<Json>
          record_version?: number
          review_note?: string | null
          skill_key?: string
          skill_name?: string
          status?: string
          updated_at?: string
          version?: number
        }
        Relationships: []
      }
      career_path_requirements: {
        Row: {
          career_path_id: string
          created_at: string
          credential_match_type: string
          display_label: string
          game_title: string | null
          id: string
          match_value: string
          sort_order: number
          weight: number
        }
        ComputedFields: never
        Insert: {
          career_path_id: string
          created_at?: string
          credential_match_type: string
          display_label: string
          game_title?: string | null
          id?: string
          match_value: string
          sort_order?: number
          weight?: number
        }
        Update: {
          career_path_id?: string
          created_at?: string
          credential_match_type?: string
          display_label?: string
          game_title?: string | null
          id?: string
          match_value?: string
          sort_order?: number
          weight?: number
        }
        Relationships: []
      }
      career_paths: {
        Row: {
          created_at: string
          id: string
          min_readiness_pct: number
          training_bridge_label: string | null
          training_bridge_url: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id: string
          min_readiness_pct?: number
          training_bridge_label?: string | null
          training_bridge_url?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          min_readiness_pct?: number
          training_bridge_label?: string | null
          training_bridge_url?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      catalog_versions: {
        Row: {
          label: string
          last_changed_at: string
          source_key: string
          version: number
        }
        ComputedFields: never
        Insert: {
          label: string
          last_changed_at?: string
          source_key: string
          version?: number
        }
        Update: {
          label?: string
          last_changed_at?: string
          source_key?: string
          version?: number
        }
        Relationships: []
      }
      challenge_lesson_mappings: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          is_active: boolean
          lesson_id: string
          notes: string | null
          play_challenge_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          lesson_id: string
          notes?: string | null
          play_challenge_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          lesson_id?: string
          notes?: string | null
          play_challenge_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "challenge_lesson_mappings_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "lessons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "challenge_lesson_mappings_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "public_lesson_outlines"
            referencedColumns: ["id"]
          },
        ]
      }
      challenge_track_membership: {
        Row: {
          challenge_id: string
          created_at: string
          id: string
          notes: string | null
          track_id: string
        }
        ComputedFields: never
        Insert: {
          challenge_id: string
          created_at?: string
          id?: string
          notes?: string | null
          track_id: string
        }
        Update: {
          challenge_id?: string
          created_at?: string
          id?: string
          notes?: string | null
          track_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "challenge_track_membership_track_id_fkey"
            columns: ["track_id"]
            isOneToOne: false
            referencedRelation: "challenge_tracks"
            referencedColumns: ["id"]
          },
        ]
      }
      challenge_tracks: {
        Row: {
          accent_color: string
          course_id: string | null
          created_at: string
          description: string | null
          gate_mode: string
          icon_name: string
          id: string
          is_active: boolean
          lesson_id: string | null
          name: string
          track_key: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          accent_color?: string
          course_id?: string | null
          created_at?: string
          description?: string | null
          gate_mode?: string
          icon_name?: string
          id?: string
          is_active?: boolean
          lesson_id?: string | null
          name: string
          track_key: string
          updated_at?: string
        }
        Update: {
          accent_color?: string
          course_id?: string | null
          created_at?: string
          description?: string | null
          gate_mode?: string
          icon_name?: string
          id?: string
          is_active?: boolean
          lesson_id?: string | null
          name?: string
          track_key?: string
          updated_at?: string
        }
        Relationships: []
      }
      channel_posts: {
        Row: {
          channel_game: Database["public"]["Enums"]["game_title"]
          content: string
          created_at: string
          id: string
          likes_count: number
          media_urls: string[] | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          channel_game: Database["public"]["Enums"]["game_title"]
          content: string
          created_at?: string
          id?: string
          likes_count?: number
          media_urls?: string[] | null
          user_id: string
        }
        Update: {
          channel_game?: Database["public"]["Enums"]["game_title"]
          content?: string
          created_at?: string
          id?: string
          likes_count?: number
          media_urls?: string[] | null
          user_id?: string
        }
        Relationships: []
      }
      channel_subscriptions: {
        Row: {
          created_at: string
          game_title: Database["public"]["Enums"]["game_title"]
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          game_title: Database["public"]["Enums"]["game_title"]
          id?: string
          user_id: string
        }
        Update: {
          created_at?: string
          game_title?: Database["public"]["Enums"]["game_title"]
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      community_memberships: {
        Row: {
          id: string
          joined_at: string
          request_status: Database["public"]["Enums"]["membership_request_status"]
          requested_at: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          reviewer_notes: string | null
          role: Database["public"]["Enums"]["community_membership_role"]
          tenant_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          joined_at?: string
          request_status?: Database["public"]["Enums"]["membership_request_status"]
          requested_at?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          reviewer_notes?: string | null
          role?: Database["public"]["Enums"]["community_membership_role"]
          tenant_id: string
          user_id: string
        }
        Update: {
          id?: string
          joined_at?: string
          request_status?: Database["public"]["Enums"]["membership_request_status"]
          requested_at?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          reviewer_notes?: string | null
          role?: Database["public"]["Enums"]["community_membership_role"]
          tenant_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "community_memberships_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "public_communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "community_memberships_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      courses: {
        Row: {
          cover_image_url: string | null
          created_at: string
          description: string | null
          difficulty_level: Database["public"]["Enums"]["difficulty_level"]
          estimated_hours: number | null
          game_title: Database["public"]["Enums"]["game_title"] | null
          id: string
          is_published: boolean
          owner_tenant_id: string | null
          tenant_id: string | null
          title: string
          updated_at: string
          visibility: string
          xp_reward: number
        }
        ComputedFields: never
        Insert: {
          cover_image_url?: string | null
          created_at?: string
          description?: string | null
          difficulty_level?: Database["public"]["Enums"]["difficulty_level"]
          estimated_hours?: number | null
          game_title?: Database["public"]["Enums"]["game_title"] | null
          id?: string
          is_published?: boolean
          owner_tenant_id?: string | null
          tenant_id?: string | null
          title: string
          updated_at?: string
          visibility?: string
          xp_reward?: number
        }
        Update: {
          cover_image_url?: string | null
          created_at?: string
          description?: string | null
          difficulty_level?: Database["public"]["Enums"]["difficulty_level"]
          estimated_hours?: number | null
          game_title?: Database["public"]["Enums"]["game_title"] | null
          id?: string
          is_published?: boolean
          owner_tenant_id?: string | null
          tenant_id?: string | null
          title?: string
          updated_at?: string
          visibility?: string
          xp_reward?: number
        }
        Relationships: [
          {
            foreignKeyName: "courses_owner_tenant_id_fkey"
            columns: ["owner_tenant_id"]
            isOneToOne: false
            referencedRelation: "public_communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "courses_owner_tenant_id_fkey"
            columns: ["owner_tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "courses_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "public_communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "courses_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      credential_id_archives: {
        Row: {
          archived_at: string
          canonical_credential_id: string | null
          external_reference_id: string | null
          original_created_at: string
          passport_id: string
          reason: string
          removed_credential_id: string
          title: string
        }
        ComputedFields: never
        Insert: {
          archived_at?: string
          canonical_credential_id?: string | null
          external_reference_id?: string | null
          original_created_at: string
          passport_id: string
          reason: string
          removed_credential_id: string
          title: string
        }
        Update: {
          archived_at?: string
          canonical_credential_id?: string | null
          external_reference_id?: string | null
          original_created_at?: string
          passport_id?: string
          reason?: string
          removed_credential_id?: string
          title?: string
        }
        Relationships: []
      }
      credential_types: {
        Row: {
          accent_color: string
          created_at: string
          description: string | null
          display_name: string
          game_title: Database["public"]["Enums"]["game_title"] | null
          icon_name: string
          id: string
          is_active: boolean
          issuer_app_slug: string | null
          skills_granted: string[]
          sort_order: number
          type_key: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          accent_color?: string
          created_at?: string
          description?: string | null
          display_name: string
          game_title?: Database["public"]["Enums"]["game_title"] | null
          icon_name?: string
          id?: string
          is_active?: boolean
          issuer_app_slug?: string | null
          skills_granted?: string[]
          sort_order?: number
          type_key: string
          updated_at?: string
        }
        Update: {
          accent_color?: string
          created_at?: string
          description?: string | null
          display_name?: string
          game_title?: Database["public"]["Enums"]["game_title"] | null
          icon_name?: string
          id?: string
          is_active?: boolean
          issuer_app_slug?: string | null
          skills_granted?: string[]
          sort_order?: number
          type_key?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "credential_types_issuer_app_slug_fkey"
            columns: ["issuer_app_slug"]
            isOneToOne: false
            referencedRelation: "authorized_apps"
            referencedColumns: ["app_slug"]
          },
        ]
      }
      disciplines: {
        Row: {
          accent_color: string | null
          created_at: string
          description: string | null
          featured: boolean
          id: string
          key: string
          name: string
          sort_order: number
          status: string
          tagline: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          accent_color?: string | null
          created_at?: string
          description?: string | null
          featured?: boolean
          id?: string
          key: string
          name: string
          sort_order?: number
          status?: string
          tagline?: string | null
          updated_at?: string
        }
        Update: {
          accent_color?: string | null
          created_at?: string
          description?: string | null
          featured?: boolean
          id?: string
          key?: string
          name?: string
          sort_order?: number
          status?: string
          tagline?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      event_matches: {
        Row: {
          created_at: string
          event_id: string
          id: string
          match_order: number
          player1_id: string | null
          player1_score: number | null
          player2_id: string | null
          player2_score: number | null
          round_number: number
          scheduled_time: string | null
          status: Database["public"]["Enums"]["match_status"]
          updated_at: string
          winner_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_id: string
          id?: string
          match_order: number
          player1_id?: string | null
          player1_score?: number | null
          player2_id?: string | null
          player2_score?: number | null
          round_number: number
          scheduled_time?: string | null
          status?: Database["public"]["Enums"]["match_status"]
          updated_at?: string
          winner_id?: string | null
        }
        Update: {
          created_at?: string
          event_id?: string
          id?: string
          match_order?: number
          player1_id?: string | null
          player1_score?: number | null
          player2_id?: string | null
          player2_score?: number | null
          round_number?: number
          scheduled_time?: string | null
          status?: Database["public"]["Enums"]["match_status"]
          updated_at?: string
          winner_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "event_matches_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      event_registrations: {
        Row: {
          bracket_seed: number | null
          event_id: string
          id: string
          registered_at: string
          status: Database["public"]["Enums"]["registration_status"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          bracket_seed?: number | null
          event_id: string
          id?: string
          registered_at?: string
          status?: Database["public"]["Enums"]["registration_status"]
          user_id: string
        }
        Update: {
          bracket_seed?: number | null
          event_id?: string
          id?: string
          registered_at?: string
          status?: Database["public"]["Enums"]["registration_status"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_registrations_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      events: {
        Row: {
          created_at: string
          created_by: string
          description: string | null
          event_type: Database["public"]["Enums"]["event_type"]
          google_calendar_event_id: string | null
          id: string
          max_participants: number | null
          min_participants: number | null
          owner_tenant_id: string | null
          registration_deadline: string | null
          scheduled_end: string
          scheduled_start: string
          status: Database["public"]["Enums"]["event_status"]
          tenant_id: string | null
          title: string
          updated_at: string
          visibility: string
          winner_id: string | null
          work_order_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          description?: string | null
          event_type?: Database["public"]["Enums"]["event_type"]
          google_calendar_event_id?: string | null
          id?: string
          max_participants?: number | null
          min_participants?: number | null
          owner_tenant_id?: string | null
          registration_deadline?: string | null
          scheduled_end: string
          scheduled_start: string
          status?: Database["public"]["Enums"]["event_status"]
          tenant_id?: string | null
          title: string
          updated_at?: string
          visibility?: string
          winner_id?: string | null
          work_order_id?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string
          description?: string | null
          event_type?: Database["public"]["Enums"]["event_type"]
          google_calendar_event_id?: string | null
          id?: string
          max_participants?: number | null
          min_participants?: number | null
          owner_tenant_id?: string | null
          registration_deadline?: string | null
          scheduled_end?: string
          scheduled_start?: string
          status?: Database["public"]["Enums"]["event_status"]
          tenant_id?: string | null
          title?: string
          updated_at?: string
          visibility?: string
          winner_id?: string | null
          work_order_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "events_owner_tenant_id_fkey"
            columns: ["owner_tenant_id"]
            isOneToOne: false
            referencedRelation: "public_communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "events_owner_tenant_id_fkey"
            columns: ["owner_tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "events_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "public_communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "events_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "events_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "public_work_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "events_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "skill_signals_canonical"
            referencedColumns: ["work_order_id"]
          },
          {
            foreignKeyName: "events_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_order_migration_readiness"
            referencedColumns: ["work_order_id"]
          },
          {
            foreignKeyName: "events_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      evidence_artifact_requirements: {
        Row: {
          artifact_id: string
          association_status: Database["public"]["Enums"]["association_status"]
          completion_id: string | null
          created_at: string
          frame_reference: string | null
          id: string
          is_active: boolean
          learner_rationale: string | null
          page_number: number | null
          requirement_id: string
          reviewed_at: string | null
          reviewed_by: string | null
          reviewer_note: string | null
          tenant_id: string | null
          timecode_end_seconds: number | null
          timecode_start_seconds: number | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          artifact_id: string
          association_status?: Database["public"]["Enums"]["association_status"]
          completion_id?: string | null
          created_at?: string
          frame_reference?: string | null
          id?: string
          is_active?: boolean
          learner_rationale?: string | null
          page_number?: number | null
          requirement_id: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          reviewer_note?: string | null
          tenant_id?: string | null
          timecode_end_seconds?: number | null
          timecode_start_seconds?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          artifact_id?: string
          association_status?: Database["public"]["Enums"]["association_status"]
          completion_id?: string | null
          created_at?: string
          frame_reference?: string | null
          id?: string
          is_active?: boolean
          learner_rationale?: string | null
          page_number?: number | null
          requirement_id?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          reviewer_note?: string | null
          tenant_id?: string | null
          timecode_end_seconds?: number | null
          timecode_start_seconds?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "evidence_artifact_requirements_artifact_id_fkey"
            columns: ["artifact_id"]
            isOneToOne: false
            referencedRelation: "evidence_artifacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evidence_artifact_requirements_completion_id_fkey"
            columns: ["completion_id"]
            isOneToOne: false
            referencedRelation: "user_work_order_completions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evidence_artifact_requirements_requirement_id_fkey"
            columns: ["requirement_id"]
            isOneToOne: false
            referencedRelation: "work_order_task_evidence_requirements"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evidence_artifact_requirements_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "public_communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evidence_artifact_requirements_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      evidence_artifacts: {
        Row: {
          artifact_kind: string
          body_structured: Json | null
          body_text: string | null
          captured_at: string | null
          completion_id: string | null
          created_at: string
          duration_seconds: number | null
          file_size: number | null
          id: string
          is_legacy: boolean
          legacy_evidence_id: string | null
          legacy_task_attribution: string
          mime_type: string | null
          status: Database["public"]["Enums"]["artifact_status"]
          storage_path: string | null
          submitted_at: string | null
          superseded_by_artifact_id: string | null
          tenant_id: string | null
          title: string | null
          updated_at: string
          user_id: string
          work_order_id: string
        }
        ComputedFields: never
        Insert: {
          artifact_kind?: string
          body_structured?: Json | null
          body_text?: string | null
          captured_at?: string | null
          completion_id?: string | null
          created_at?: string
          duration_seconds?: number | null
          file_size?: number | null
          id?: string
          is_legacy?: boolean
          legacy_evidence_id?: string | null
          legacy_task_attribution?: string
          mime_type?: string | null
          status?: Database["public"]["Enums"]["artifact_status"]
          storage_path?: string | null
          submitted_at?: string | null
          superseded_by_artifact_id?: string | null
          tenant_id?: string | null
          title?: string | null
          updated_at?: string
          user_id: string
          work_order_id: string
        }
        Update: {
          artifact_kind?: string
          body_structured?: Json | null
          body_text?: string | null
          captured_at?: string | null
          completion_id?: string | null
          created_at?: string
          duration_seconds?: number | null
          file_size?: number | null
          id?: string
          is_legacy?: boolean
          legacy_evidence_id?: string | null
          legacy_task_attribution?: string
          mime_type?: string | null
          status?: Database["public"]["Enums"]["artifact_status"]
          storage_path?: string | null
          submitted_at?: string | null
          superseded_by_artifact_id?: string | null
          tenant_id?: string | null
          title?: string | null
          updated_at?: string
          user_id?: string
          work_order_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "evidence_artifacts_completion_id_fkey"
            columns: ["completion_id"]
            isOneToOne: false
            referencedRelation: "user_work_order_completions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evidence_artifacts_legacy_evidence_id_fkey"
            columns: ["legacy_evidence_id"]
            isOneToOne: false
            referencedRelation: "work_order_evidence"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evidence_artifacts_superseded_by_artifact_id_fkey"
            columns: ["superseded_by_artifact_id"]
            isOneToOne: false
            referencedRelation: "evidence_artifacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evidence_artifacts_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "public_communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evidence_artifacts_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evidence_artifacts_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "public_work_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evidence_artifacts_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "skill_signals_canonical"
            referencedColumns: ["work_order_id"]
          },
          {
            foreignKeyName: "evidence_artifacts_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_order_migration_readiness"
            referencedColumns: ["work_order_id"]
          },
          {
            foreignKeyName: "evidence_artifacts_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      external_content_mappings: {
        Row: {
          created_at: string
          created_by: string | null
          external_id: string
          id: string
          is_active: boolean
          lesson_id: string | null
          notes: string | null
          source_slug: string
          updated_at: string
          work_order_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          external_id: string
          id?: string
          is_active?: boolean
          lesson_id?: string | null
          notes?: string | null
          source_slug: string
          updated_at?: string
          work_order_id?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          external_id?: string
          id?: string
          is_active?: boolean
          lesson_id?: string | null
          notes?: string | null
          source_slug?: string
          updated_at?: string
          work_order_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "external_content_mappings_source_slug_fkey"
            columns: ["source_slug"]
            isOneToOne: false
            referencedRelation: "learning_sources"
            referencedColumns: ["slug"]
          },
        ]
      }
      game_channels: {
        Row: {
          accent_color: string
          cover_image_url: string | null
          created_at: string
          description: string | null
          game_title: Database["public"]["Enums"]["game_title"]
          id: string
          member_count: number
          name: string
          work_order_count: number
        }
        ComputedFields: never
        Insert: {
          accent_color?: string
          cover_image_url?: string | null
          created_at?: string
          description?: string | null
          game_title: Database["public"]["Enums"]["game_title"]
          id?: string
          member_count?: number
          name: string
          work_order_count?: number
        }
        Update: {
          accent_color?: string
          cover_image_url?: string | null
          created_at?: string
          description?: string | null
          game_title?: Database["public"]["Enums"]["game_title"]
          id?: string
          member_count?: number
          name?: string
          work_order_count?: number
        }
        Relationships: []
      }
      internal_dispatch_targets: {
        Row: {
          headers: NonNullable<Json>
          name: string
          updated_at: string
          url: string
        }
        ComputedFields: never
        Insert: {
          headers?: NonNullable<Json>
          name: string
          updated_at?: string
          url: string
        }
        Update: {
          headers?: NonNullable<Json>
          name?: string
          updated_at?: string
          url?: string
        }
        Relationships: []
      }
      leaderboard_embed_configs: {
        Row: {
          created_at: string
          created_by: string
          display_count: number
          embed_token: string
          expires_at: string | null
          game_title: Database["public"]["Enums"]["game_title"] | null
          id: string
          is_active: boolean
          show_avatars: boolean
          show_change: boolean
          tenant_id: string | null
          theme: string
          title: string
          work_order_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          display_count?: number
          embed_token?: string
          expires_at?: string | null
          game_title?: Database["public"]["Enums"]["game_title"] | null
          id?: string
          is_active?: boolean
          show_avatars?: boolean
          show_change?: boolean
          tenant_id?: string | null
          theme?: string
          title: string
          work_order_id?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string
          display_count?: number
          embed_token?: string
          expires_at?: string | null
          game_title?: Database["public"]["Enums"]["game_title"] | null
          id?: string
          is_active?: boolean
          show_avatars?: boolean
          show_change?: boolean
          tenant_id?: string | null
          theme?: string
          title?: string
          work_order_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "leaderboard_embed_configs_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "public_communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leaderboard_embed_configs_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leaderboard_embed_configs_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "public_work_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leaderboard_embed_configs_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "skill_signals_canonical"
            referencedColumns: ["work_order_id"]
          },
          {
            foreignKeyName: "leaderboard_embed_configs_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_order_migration_readiness"
            referencedColumns: ["work_order_id"]
          },
          {
            foreignKeyName: "leaderboard_embed_configs_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      learning_source_identity: {
        Row: {
          email: string | null
          external_user_id: string
          id: string
          last_seen_at: string | null
          linked_at: string
          matched_via: string
          source_slug: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          email?: string | null
          external_user_id: string
          id?: string
          last_seen_at?: string | null
          linked_at?: string
          matched_via?: string
          source_slug: string
          user_id: string
        }
        Update: {
          email?: string | null
          external_user_id?: string
          id?: string
          last_seen_at?: string | null
          linked_at?: string
          matched_via?: string
          source_slug?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "learning_source_identity_source_slug_fkey"
            columns: ["source_slug"]
            isOneToOne: false
            referencedRelation: "learning_sources"
            referencedColumns: ["slug"]
          },
        ]
      }
      learning_source_pull_attempts: {
        Row: {
          action: string
          created_at: string
          direction: string
          error: string | null
          error_history: NonNullable<Json>
          external_attempt_id: string | null
          id: string
          request: Json | null
          response: Json | null
          source_slug: string
          status: string
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          direction?: string
          error?: string | null
          error_history?: NonNullable<Json>
          external_attempt_id?: string | null
          id?: string
          request?: Json | null
          response?: Json | null
          source_slug: string
          status?: string
        }
        Update: {
          action?: string
          created_at?: string
          direction?: string
          error?: string | null
          error_history?: NonNullable<Json>
          external_attempt_id?: string | null
          id?: string
          request?: Json | null
          response?: Json | null
          source_slug?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "learning_source_pull_attempts_source_slug_fkey"
            columns: ["source_slug"]
            isOneToOne: false
            referencedRelation: "learning_sources"
            referencedColumns: ["slug"]
          },
        ]
      }
      learning_source_pull_cursor: {
        Row: {
          last_completed_at: string | null
          last_external_id: string | null
          source_slug: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          last_completed_at?: string | null
          last_external_id?: string | null
          source_slug: string
          updated_at?: string
        }
        Update: {
          last_completed_at?: string | null
          last_external_id?: string | null
          source_slug?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "learning_source_pull_cursor_source_slug_fkey"
            columns: ["source_slug"]
            isOneToOne: true
            referencedRelation: "learning_sources"
            referencedColumns: ["slug"]
          },
        ]
      }
      learning_sources: {
        Row: {
          created_at: string
          display_name: string
          hmac_secret_env_name: string | null
          icon_url: string | null
          ingestion_mode: string
          is_active: boolean
          shadow_mode: boolean
          skill_tag_pattern: string
          slug: string
          strict_mode: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_name: string
          hmac_secret_env_name?: string | null
          icon_url?: string | null
          ingestion_mode?: string
          is_active?: boolean
          shadow_mode?: boolean
          skill_tag_pattern?: string
          slug: string
          strict_mode?: boolean
          updated_at?: string
        }
        Update: {
          created_at?: string
          display_name?: string
          hmac_secret_env_name?: string | null
          icon_url?: string | null
          ingestion_mode?: string
          is_active?: boolean
          shadow_mode?: boolean
          skill_tag_pattern?: string
          slug?: string
          strict_mode?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      lesson_quiz_keys: {
        Row: {
          answers: NonNullable<Json>
          lesson_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          answers?: NonNullable<Json>
          lesson_id: string
          updated_at?: string
        }
        Update: {
          answers?: NonNullable<Json>
          lesson_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      lessons: {
        Row: {
          content: Json | null
          created_at: string
          duration_minutes: number | null
          id: string
          lesson_type: Database["public"]["Enums"]["lesson_type"]
          module_id: string
          order_index: number
          passing_score: number | null
          title: string
          updated_at: string
          work_order_id: string | null
          xp_reward: number
        }
        ComputedFields: never
        Insert: {
          content?: Json | null
          created_at?: string
          duration_minutes?: number | null
          id?: string
          lesson_type?: Database["public"]["Enums"]["lesson_type"]
          module_id: string
          order_index?: number
          passing_score?: number | null
          title: string
          updated_at?: string
          work_order_id?: string | null
          xp_reward?: number
        }
        Update: {
          content?: Json | null
          created_at?: string
          duration_minutes?: number | null
          id?: string
          lesson_type?: Database["public"]["Enums"]["lesson_type"]
          module_id?: string
          order_index?: number
          passing_score?: number | null
          title?: string
          updated_at?: string
          work_order_id?: string | null
          xp_reward?: number
        }
        Relationships: [
          {
            foreignKeyName: "lessons_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "modules"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lessons_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "public_work_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lessons_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "skill_signals_canonical"
            referencedColumns: ["work_order_id"]
          },
          {
            foreignKeyName: "lessons_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_order_migration_readiness"
            referencedColumns: ["work_order_id"]
          },
          {
            foreignKeyName: "lessons_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      modules: {
        Row: {
          course_id: string
          created_at: string
          description: string | null
          id: string
          order_index: number
          title: string
          updated_at: string
          xp_reward: number
        }
        ComputedFields: never
        Insert: {
          course_id: string
          created_at?: string
          description?: string | null
          id?: string
          order_index?: number
          title: string
          updated_at?: string
          xp_reward?: number
        }
        Update: {
          course_id?: string
          created_at?: string
          description?: string | null
          id?: string
          order_index?: number
          title?: string
          updated_at?: string
          xp_reward?: number
        }
        Relationships: [
          {
            foreignKeyName: "modules_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      notebook_attempts: {
        Row: {
          citation_count: number
          context_type: string | null
          created_at: string
          game_title: string | null
          id: string
          latency_ms: number | null
          notebook_id: string | null
          persona_id: string | null
          reason: string | null
          status: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          citation_count?: number
          context_type?: string | null
          created_at?: string
          game_title?: string | null
          id?: string
          latency_ms?: number | null
          notebook_id?: string | null
          persona_id?: string | null
          reason?: string | null
          status: string
          user_id?: string | null
        }
        Update: {
          citation_count?: number
          context_type?: string | null
          created_at?: string
          game_title?: string | null
          id?: string
          latency_ms?: number | null
          notebook_id?: string | null
          persona_id?: string | null
          reason?: string | null
          status?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "notebook_attempts_persona_id_fkey"
            columns: ["persona_id"]
            isOneToOne: false
            referencedRelation: "ai_persona_configs"
            referencedColumns: ["id"]
          },
        ]
      }
      passport_link_tokens: {
        Row: {
          consumed_at: string | null
          created_at: string
          expires_at: string
          external_user_id: string | null
          intent: string
          issued_to_app: string
          token: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          consumed_at?: string | null
          created_at?: string
          expires_at: string
          external_user_id?: string | null
          intent?: string
          issued_to_app: string
          token: string
          user_id: string
        }
        Update: {
          consumed_at?: string | null
          created_at?: string
          expires_at?: string
          external_user_id?: string | null
          intent?: string
          issued_to_app?: string
          token?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "passport_link_tokens_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      play_identity: {
        Row: {
          email: string | null
          external_user_id: string
          last_seen_at: string | null
          linked_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          email?: string | null
          external_user_id: string
          last_seen_at?: string | null
          linked_at?: string
          user_id: string
        }
        Update: {
          email?: string | null
          external_user_id?: string
          last_seen_at?: string | null
          linked_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "play_identity_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      play_outbound_queue: {
        Row: {
          attempts: number
          causation_event_id: string | null
          created_at: string
          delivered_at: string | null
          event_type: string
          id: string
          last_error: string | null
          origin_site: string
          payload: NonNullable<Json>
          status: string
          updated_at: string
          user_id: string | null
          work_order_id: string | null
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          causation_event_id?: string | null
          created_at?: string
          delivered_at?: string | null
          event_type: string
          id?: string
          last_error?: string | null
          origin_site?: string
          payload?: NonNullable<Json>
          status?: string
          updated_at?: string
          user_id?: string | null
          work_order_id?: string | null
        }
        Update: {
          attempts?: number
          causation_event_id?: string | null
          created_at?: string
          delivered_at?: string | null
          event_type?: string
          id?: string
          last_error?: string | null
          origin_site?: string
          payload?: NonNullable<Json>
          status?: string
          updated_at?: string
          user_id?: string | null
          work_order_id?: string | null
        }
        Relationships: []
      }
      play_poll_cursor: {
        Row: {
          action: string
          since: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          action: string
          since?: string | null
          updated_at?: string
        }
        Update: {
          action?: string
          since?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      play_replay_queue: {
        Row: {
          attempts_matched: number | null
          attempts_replayed: number | null
          challenge_id: string | null
          created_at: string
          email: string | null
          id: string
          last_error: string | null
          processed_at: string | null
          reason: string
          source_slug: string
          status: string
        }
        ComputedFields: never
        Insert: {
          attempts_matched?: number | null
          attempts_replayed?: number | null
          challenge_id?: string | null
          created_at?: string
          email?: string | null
          id?: string
          last_error?: string | null
          processed_at?: string | null
          reason: string
          source_slug?: string
          status?: string
        }
        Update: {
          attempts_matched?: number | null
          attempts_replayed?: number | null
          challenge_id?: string | null
          created_at?: string
          email?: string | null
          id?: string
          last_error?: string | null
          processed_at?: string | null
          reason?: string
          source_slug?: string
          status?: string
        }
        Relationships: []
      }
      play_sync_attempts: {
        Row: {
          action: string
          created_at: string
          direction: Database["public"]["Enums"]["play_sync_direction"]
          error: string | null
          external_attempt_id: string | null
          id: string
          request: Json | null
          response: Json | null
          status: Database["public"]["Enums"]["play_sync_status"]
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          direction: Database["public"]["Enums"]["play_sync_direction"]
          error?: string | null
          external_attempt_id?: string | null
          id?: string
          request?: Json | null
          response?: Json | null
          status?: Database["public"]["Enums"]["play_sync_status"]
        }
        Update: {
          action?: string
          created_at?: string
          direction?: Database["public"]["Enums"]["play_sync_direction"]
          error?: string | null
          external_attempt_id?: string | null
          id?: string
          request?: Json | null
          response?: Json | null
          status?: Database["public"]["Enums"]["play_sync_status"]
        }
        Relationships: []
      }
      points_redemptions: {
        Row: {
          cost: number
          created_at: string
          decided_at: string | null
          decided_by: string | null
          id: string
          ledger_entry_id: string | null
          note: string | null
          option_id: string
          request_key: string | null
          status: string
          tenant_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cost: number
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          id?: string
          ledger_entry_id?: string | null
          note?: string | null
          option_id: string
          request_key?: string | null
          status?: string
          tenant_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          cost?: number
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          id?: string
          ledger_entry_id?: string | null
          note?: string | null
          option_id?: string
          request_key?: string | null
          status?: string
          tenant_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "points_redemptions_ledger_entry_id_fkey"
            columns: ["ledger_entry_id"]
            isOneToOne: false
            referencedRelation: "user_points"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "points_redemptions_option_id_fkey"
            columns: ["option_id"]
            isOneToOne: false
            referencedRelation: "program_redemption_options"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "points_redemptions_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "public_communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "points_redemptions_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      post_auth_intents: {
        Row: {
          created_at: string
          expires_at: string
          id: string
          path: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at?: string
          id?: string
          path: string
        }
        Update: {
          created_at?: string
          expires_at?: string
          id?: string
          path?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          employability_score: number | null
          id: string
          skills: Json | null
          tenant_id: string | null
          updated_at: string
          username: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          employability_score?: number | null
          id: string
          skills?: Json | null
          tenant_id?: string | null
          updated_at?: string
          username?: string | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          employability_score?: number | null
          id?: string
          skills?: Json | null
          tenant_id?: string | null
          updated_at?: string
          username?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "profiles_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "public_communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profiles_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      program_applications: {
        Row: {
          application_id: string
          program_id: string
        }
        ComputedFields: never
        Insert: {
          application_id: string
          program_id: string
        }
        Update: {
          application_id?: string
          program_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "program_applications_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "applications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "program_applications_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
        ]
      }
      program_games: {
        Row: {
          created_at: string
          game_title: Database["public"]["Enums"]["game_title"]
          program_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          game_title: Database["public"]["Enums"]["game_title"]
          program_id: string
        }
        Update: {
          created_at?: string
          game_title?: Database["public"]["Enums"]["game_title"]
          program_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "program_games_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
        ]
      }
      program_pathways: {
        Row: {
          course_id: string | null
          created_at: string
          id: string
          label: string | null
          program_id: string
          sort_order: number
          work_order_id: string | null
        }
        ComputedFields: never
        Insert: {
          course_id?: string | null
          created_at?: string
          id?: string
          label?: string | null
          program_id: string
          sort_order?: number
          work_order_id?: string | null
        }
        Update: {
          course_id?: string | null
          created_at?: string
          id?: string
          label?: string | null
          program_id?: string
          sort_order?: number
          work_order_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "program_pathways_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "program_pathways_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "program_pathways_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "public_work_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "program_pathways_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "skill_signals_canonical"
            referencedColumns: ["work_order_id"]
          },
          {
            foreignKeyName: "program_pathways_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_order_migration_readiness"
            referencedColumns: ["work_order_id"]
          },
          {
            foreignKeyName: "program_pathways_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      program_redemption_options: {
        Row: {
          approval_required: boolean
          cost: number
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          kind: string
          name: string
          program_id: string
          requires_reviewed_evidence: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          approval_required?: boolean
          cost: number
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          kind: string
          name: string
          program_id: string
          requires_reviewed_evidence?: boolean
          updated_at?: string
        }
        Update: {
          approval_required?: boolean
          cost?: number
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          kind?: string
          name?: string
          program_id?: string
          requires_reviewed_evidence?: boolean
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "program_redemption_options_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
        ]
      }
      program_requirements: {
        Row: {
          created_at: string
          external_required: string | null
          id: string
          is_current: boolean
          program_id: string
          requirement_key: string
          requirement_text: string
          sim_supported: string | null
          updated_at: string
          version: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          external_required?: string | null
          id?: string
          is_current?: boolean
          program_id: string
          requirement_key: string
          requirement_text: string
          sim_supported?: string | null
          updated_at?: string
          version: string
        }
        Update: {
          created_at?: string
          external_required?: string | null
          id?: string
          is_current?: boolean
          program_id?: string
          requirement_key?: string
          requirement_text?: string
          sim_supported?: string | null
          updated_at?: string
          version?: string
        }
        Relationships: [
          {
            foreignKeyName: "program_requirements_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
        ]
      }
      programs: {
        Row: {
          accent_color: string | null
          availability: string
          canonical_url: string | null
          capabilities: NonNullable<Json>
          created_at: string
          id: string
          is_academy_program: boolean
          key: string
          kind: string
          legacy_urls: string[]
          logo_url: string | null
          name: string
          owner_contact: string | null
          short_name: string | null
          sort_order: number
          tagline: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          accent_color?: string | null
          availability?: string
          canonical_url?: string | null
          capabilities?: NonNullable<Json>
          created_at?: string
          id?: string
          is_academy_program?: boolean
          key: string
          kind?: string
          legacy_urls?: string[]
          logo_url?: string | null
          name: string
          owner_contact?: string | null
          short_name?: string | null
          sort_order?: number
          tagline?: string | null
          updated_at?: string
        }
        Update: {
          accent_color?: string | null
          availability?: string
          canonical_url?: string | null
          capabilities?: NonNullable<Json>
          created_at?: string
          id?: string
          is_academy_program?: boolean
          key?: string
          kind?: string
          legacy_urls?: string[]
          logo_url?: string | null
          name?: string
          owner_contact?: string | null
          short_name?: string | null
          sort_order?: number
          tagline?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      registration_codes: {
        Row: {
          code: string
          created_at: string
          created_by: string
          current_uses: number
          description: string | null
          expires_at: string | null
          id: string
          is_active: boolean
          max_uses: number | null
          tenant_id: string | null
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          created_by: string
          current_uses?: number
          description?: string | null
          expires_at?: string | null
          id?: string
          is_active?: boolean
          max_uses?: number | null
          tenant_id?: string | null
        }
        Update: {
          code?: string
          created_at?: string
          created_by?: string
          current_uses?: number
          description?: string | null
          expires_at?: string | null
          id?: string
          is_active?: boolean
          max_uses?: number | null
          tenant_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "registration_codes_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "public_communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "registration_codes_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      scorm_course_progress: {
        Row: {
          attempts: number
          course_id: string
          created_at: string
          id: string
          last_session_at: string | null
          last_session_id: string | null
          lesson_id: string | null
          lesson_location: string | null
          lesson_status: string
          score: number | null
          score_raw: number | null
          suspend_data: string | null
          total_time_seconds: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          course_id: string
          created_at?: string
          id?: string
          last_session_at?: string | null
          last_session_id?: string | null
          lesson_id?: string | null
          lesson_location?: string | null
          lesson_status?: string
          score?: number | null
          score_raw?: number | null
          suspend_data?: string | null
          total_time_seconds?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          attempts?: number
          course_id?: string
          created_at?: string
          id?: string
          last_session_at?: string | null
          last_session_id?: string | null
          lesson_id?: string | null
          lesson_location?: string | null
          lesson_status?: string
          score?: number | null
          score_raw?: number | null
          suspend_data?: string | null
          total_time_seconds?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      scorm_course_work_orders: {
        Row: {
          course_id: string
          created_at: string
          id: string
          is_lead: boolean
          position: number
          work_order_id: string
        }
        ComputedFields: never
        Insert: {
          course_id: string
          created_at?: string
          id?: string
          is_lead?: boolean
          position?: number
          work_order_id: string
        }
        Update: {
          course_id?: string
          created_at?: string
          id?: string
          is_lead?: boolean
          position?: number
          work_order_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "scorm_course_work_orders_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "scorm_courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "scorm_course_work_orders_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "public_work_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "scorm_course_work_orders_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "skill_signals_canonical"
            referencedColumns: ["work_order_id"]
          },
          {
            foreignKeyName: "scorm_course_work_orders_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_order_migration_readiness"
            referencedColumns: ["work_order_id"]
          },
          {
            foreignKeyName: "scorm_course_work_orders_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      scorm_courses: {
        Row: {
          ai_enhanced: Json | null
          bundle_id: string
          cover_image_url: string | null
          created_at: string
          description: string | null
          destination: string
          generated_by: string | null
          id: string
          is_published: boolean
          manifest_url: string
          published_at: string | null
          scorm_version: string
          source_challenge_id: string | null
          title: string
          updated_at: string
          work_order_id: string | null
          zip_url: string | null
        }
        ComputedFields: never
        Insert: {
          ai_enhanced?: Json | null
          bundle_id: string
          cover_image_url?: string | null
          created_at?: string
          description?: string | null
          destination: string
          generated_by?: string | null
          id?: string
          is_published?: boolean
          manifest_url: string
          published_at?: string | null
          scorm_version?: string
          source_challenge_id?: string | null
          title: string
          updated_at?: string
          work_order_id?: string | null
          zip_url?: string | null
        }
        Update: {
          ai_enhanced?: Json | null
          bundle_id?: string
          cover_image_url?: string | null
          created_at?: string
          description?: string | null
          destination?: string
          generated_by?: string | null
          id?: string
          is_published?: boolean
          manifest_url?: string
          published_at?: string | null
          scorm_version?: string
          source_challenge_id?: string | null
          title?: string
          updated_at?: string
          work_order_id?: string | null
          zip_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "scorm_courses_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "public_work_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "scorm_courses_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "skill_signals_canonical"
            referencedColumns: ["work_order_id"]
          },
          {
            foreignKeyName: "scorm_courses_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_order_migration_readiness"
            referencedColumns: ["work_order_id"]
          },
          {
            foreignKeyName: "scorm_courses_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      scorm_launch_tokens: {
        Row: {
          challenge_id: string
          created_at: string
          expires_at: string
          id: string
          preliminary_score: number | null
          scorm_session_id: string | null
          scorm_student_id: string
          scorm_student_name: string | null
          status: string
          token: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          challenge_id: string
          created_at?: string
          expires_at?: string
          id?: string
          preliminary_score?: number | null
          scorm_session_id?: string | null
          scorm_student_id: string
          scorm_student_name?: string | null
          status?: string
          token: string
          updated_at?: string
        }
        Update: {
          challenge_id?: string
          created_at?: string
          expires_at?: string
          id?: string
          preliminary_score?: number | null
          scorm_session_id?: string | null
          scorm_student_id?: string
          scorm_student_name?: string | null
          status?: string
          token?: string
          updated_at?: string
        }
        Relationships: []
      }
      signal_strength_schemes: {
        Row: {
          allowed_values: string[]
          created_at: string
          description: string
          id: string
          is_active: boolean
          scheme_key: string
        }
        ComputedFields: never
        Insert: {
          allowed_values: string[]
          created_at?: string
          description: string
          id?: string
          is_active?: boolean
          scheme_key: string
        }
        Update: {
          allowed_values?: string[]
          created_at?: string
          description?: string
          id?: string
          is_active?: boolean
          scheme_key?: string
        }
        Relationships: []
      }
      sim_categories: {
        Row: {
          accent_color: string
          created_at: string
          deep_dive_resources: NonNullable<Json>
          default_game_titles: Database["public"]["Enums"]["game_title"][]
          display_order: number
          icon_key: string
          id: string
          is_active: boolean
          key: string
          show_in_sidebar: boolean
          sidebar_label: string | null
          subtitle: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          accent_color?: string
          created_at?: string
          deep_dive_resources?: NonNullable<Json>
          default_game_titles?: Database["public"]["Enums"]["game_title"][]
          display_order?: number
          icon_key?: string
          id?: string
          is_active?: boolean
          key: string
          show_in_sidebar?: boolean
          sidebar_label?: string | null
          subtitle?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          accent_color?: string
          created_at?: string
          deep_dive_resources?: NonNullable<Json>
          default_game_titles?: Database["public"]["Enums"]["game_title"][]
          display_order?: number
          icon_key?: string
          id?: string
          is_active?: boolean
          key?: string
          show_in_sidebar?: boolean
          sidebar_label?: string | null
          subtitle?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      sim_category_deep_dive: {
        Row: {
          category_id: string
          created_at: string
          display_order: number
          resource_id: string
        }
        ComputedFields: never
        Insert: {
          category_id: string
          created_at?: string
          display_order?: number
          resource_id: string
        }
        Update: {
          category_id?: string
          created_at?: string
          display_order?: number
          resource_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "sim_category_deep_dive_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "sim_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sim_category_deep_dive_resource_id_fkey"
            columns: ["resource_id"]
            isOneToOne: false
            referencedRelation: "sim_deep_dive_resources"
            referencedColumns: ["id"]
          },
        ]
      }
      sim_deep_dive_resources: {
        Row: {
          accent_color: string
          created_at: string
          cta_label: string | null
          description: string | null
          display_order: number
          href: string
          icon_key: string
          id: string
          is_active: boolean
          key: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          accent_color?: string
          created_at?: string
          cta_label?: string | null
          description?: string | null
          display_order?: number
          href: string
          icon_key?: string
          id?: string
          is_active?: boolean
          key: string
          title: string
          updated_at?: string
        }
        Update: {
          accent_color?: string
          created_at?: string
          cta_label?: string | null
          description?: string | null
          display_order?: number
          href?: string
          icon_key?: string
          id?: string
          is_active?: boolean
          key?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      sim_resources: {
        Row: {
          accent_color: string
          created_at: string
          description: string | null
          game_title: Database["public"]["Enums"]["game_title"]
          href: string
          icon_name: string
          id: string
          is_active: boolean
          media_id: string | null
          sort_order: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          accent_color?: string
          created_at?: string
          description?: string | null
          game_title: Database["public"]["Enums"]["game_title"]
          href: string
          icon_name?: string
          id?: string
          is_active?: boolean
          media_id?: string | null
          sort_order?: number
          title: string
          updated_at?: string
        }
        Update: {
          accent_color?: string
          created_at?: string
          description?: string | null
          game_title?: Database["public"]["Enums"]["game_title"]
          href?: string
          icon_name?: string
          id?: string
          is_active?: boolean
          media_id?: string | null
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "sim_resources_media_id_fkey"
            columns: ["media_id"]
            isOneToOne: false
            referencedRelation: "site_media"
            referencedColumns: ["id"]
          },
        ]
      }
      simulation_activity_cache: {
        Row: {
          activity_category: string | null
          canonical_description: string | null
          canonical_name: string | null
          canonical_slug: string | null
          canonical_status: string | null
          created_at: string
          game_version: string | null
          gg_game_id: string | null
          gg_game_name: string | null
          gg_game_slug: string | null
          industry_domain: string | null
          last_synced_at: string
          platform_applicability: Json | null
          provenance: string | null
          schema_version: number | null
          simulation_activity_id: string
          source_payload: Json | null
          source_updated_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activity_category?: string | null
          canonical_description?: string | null
          canonical_name?: string | null
          canonical_slug?: string | null
          canonical_status?: string | null
          created_at?: string
          game_version?: string | null
          gg_game_id?: string | null
          gg_game_name?: string | null
          gg_game_slug?: string | null
          industry_domain?: string | null
          last_synced_at?: string
          platform_applicability?: Json | null
          provenance?: string | null
          schema_version?: number | null
          simulation_activity_id: string
          source_payload?: Json | null
          source_updated_at?: string | null
          updated_at?: string
        }
        Update: {
          activity_category?: string | null
          canonical_description?: string | null
          canonical_name?: string | null
          canonical_slug?: string | null
          canonical_status?: string | null
          created_at?: string
          game_version?: string | null
          gg_game_id?: string | null
          gg_game_name?: string | null
          gg_game_slug?: string | null
          industry_domain?: string | null
          last_synced_at?: string
          platform_applicability?: Json | null
          provenance?: string | null
          schema_version?: number | null
          simulation_activity_id?: string
          source_payload?: Json | null
          source_updated_at?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      simulation_activity_reconciliation: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          created_at: string
          diagnostics: NonNullable<Json>
          id: string
          is_deterministic: boolean
          last_run_at: string
          match_basis: string | null
          matched_challenge_id: string | null
          proposed_simulation_activity_id: string | null
          reopened_at: string | null
          resolved: boolean
          status: string
          updated_at: string
          work_order_id: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          diagnostics?: NonNullable<Json>
          id?: string
          is_deterministic?: boolean
          last_run_at?: string
          match_basis?: string | null
          matched_challenge_id?: string | null
          proposed_simulation_activity_id?: string | null
          reopened_at?: string | null
          resolved?: boolean
          status?: string
          updated_at?: string
          work_order_id: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          diagnostics?: NonNullable<Json>
          id?: string
          is_deterministic?: boolean
          last_run_at?: string
          match_basis?: string | null
          matched_challenge_id?: string | null
          proposed_simulation_activity_id?: string | null
          reopened_at?: string | null
          resolved?: boolean
          status?: string
          updated_at?: string
          work_order_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "simulation_activity_reconciliation_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: true
            referencedRelation: "public_work_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "simulation_activity_reconciliation_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: true
            referencedRelation: "skill_signals_canonical"
            referencedColumns: ["work_order_id"]
          },
          {
            foreignKeyName: "simulation_activity_reconciliation_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: true
            referencedRelation: "work_order_migration_readiness"
            referencedColumns: ["work_order_id"]
          },
          {
            foreignKeyName: "simulation_activity_reconciliation_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: true
            referencedRelation: "work_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      simulation_items: {
        Row: {
          cat_key: string | null
          correct: boolean
          created_at: string
          critical: boolean
          display_order: number
          icon: string | null
          id: string
          item_key: string
          name: string
          seq: number | null
          simulation_id: string
          sub: string | null
          updated_at: string
          why: string | null
        }
        ComputedFields: never
        Insert: {
          cat_key?: string | null
          correct?: boolean
          created_at?: string
          critical?: boolean
          display_order?: number
          icon?: string | null
          id?: string
          item_key: string
          name: string
          seq?: number | null
          simulation_id: string
          sub?: string | null
          updated_at?: string
          why?: string | null
        }
        Update: {
          cat_key?: string | null
          correct?: boolean
          created_at?: string
          critical?: boolean
          display_order?: number
          icon?: string | null
          id?: string
          item_key?: string
          name?: string
          seq?: number | null
          simulation_id?: string
          sub?: string | null
          updated_at?: string
          why?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "simulation_items_simulation_id_fkey"
            columns: ["simulation_id"]
            isOneToOne: false
            referencedRelation: "simulations"
            referencedColumns: ["id"]
          },
        ]
      }
      simulation_runs: {
        Row: {
          archetype: string
          created_at: string
          critical_hits: NonNullable<Json>
          debrief: NonNullable<Json>
          grade: string | null
          id: string
          item_selections: NonNullable<Json>
          max: number
          percent: number
          raw: number
          simulation_id: string
          stand_down: boolean
          user_id: string
          work_order_id: string | null
        }
        ComputedFields: never
        Insert: {
          archetype: string
          created_at?: string
          critical_hits?: NonNullable<Json>
          debrief?: NonNullable<Json>
          grade?: string | null
          id?: string
          item_selections?: NonNullable<Json>
          max?: number
          percent?: number
          raw?: number
          simulation_id: string
          stand_down?: boolean
          user_id: string
          work_order_id?: string | null
        }
        Update: {
          archetype?: string
          created_at?: string
          critical_hits?: NonNullable<Json>
          debrief?: NonNullable<Json>
          grade?: string | null
          id?: string
          item_selections?: NonNullable<Json>
          max?: number
          percent?: number
          raw?: number
          simulation_id?: string
          stand_down?: boolean
          user_id?: string
          work_order_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "simulation_runs_simulation_id_fkey"
            columns: ["simulation_id"]
            isOneToOne: false
            referencedRelation: "simulations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "simulation_runs_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "public_work_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "simulation_runs_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "skill_signals_canonical"
            referencedColumns: ["work_order_id"]
          },
          {
            foreignKeyName: "simulation_runs_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_order_migration_readiness"
            referencedColumns: ["work_order_id"]
          },
          {
            foreignKeyName: "simulation_runs_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      simulations: {
        Row: {
          blurb: string | null
          briefing: NonNullable<Json>
          cats: NonNullable<Json>
          config: NonNullable<Json>
          created_at: string
          facts: NonNullable<Json>
          game_prefix: string | null
          id: string
          job_label: string | null
          job_type: string | null
          sim_id_external: string | null
          sim_type: string
          status: string
          tenant_id: string | null
          title: string
          track_key: string
          updated_at: string
          wo_code: string
          work_order_id: string
        }
        ComputedFields: never
        Insert: {
          blurb?: string | null
          briefing?: NonNullable<Json>
          cats?: NonNullable<Json>
          config?: NonNullable<Json>
          created_at?: string
          facts?: NonNullable<Json>
          game_prefix?: string | null
          id?: string
          job_label?: string | null
          job_type?: string | null
          sim_id_external?: string | null
          sim_type: string
          status?: string
          tenant_id?: string | null
          title: string
          track_key?: string
          updated_at?: string
          wo_code: string
          work_order_id: string
        }
        Update: {
          blurb?: string | null
          briefing?: NonNullable<Json>
          cats?: NonNullable<Json>
          config?: NonNullable<Json>
          created_at?: string
          facts?: NonNullable<Json>
          game_prefix?: string | null
          id?: string
          job_label?: string | null
          job_type?: string | null
          sim_id_external?: string | null
          sim_type?: string
          status?: string
          tenant_id?: string | null
          title?: string
          track_key?: string
          updated_at?: string
          wo_code?: string
          work_order_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "simulations_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "public_communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "simulations_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "simulations_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "public_work_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "simulations_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "skill_signals_canonical"
            referencedColumns: ["work_order_id"]
          },
          {
            foreignKeyName: "simulations_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_order_migration_readiness"
            referencedColumns: ["work_order_id"]
          },
          {
            foreignKeyName: "simulations_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      site_media: {
        Row: {
          alt_text: string | null
          created_at: string
          id: string
          is_active: boolean
          location_key: string
          media_type: string
          metadata: Json | null
          title: string
          updated_at: string
          url: string
        }
        ComputedFields: never
        Insert: {
          alt_text?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          location_key: string
          media_type: string
          metadata?: Json | null
          title: string
          updated_at?: string
          url: string
        }
        Update: {
          alt_text?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          location_key?: string
          media_type?: string
          metadata?: Json | null
          title?: string
          updated_at?: string
          url?: string
        }
        Relationships: []
      }
      skill_aliases: {
        Row: {
          alias_key: string
          canonical_skill_id: string
          created_at: string
          game_title: Database["public"]["Enums"]["game_title"] | null
          id: string
          note: string | null
          source: string
        }
        ComputedFields: never
        Insert: {
          alias_key: string
          canonical_skill_id: string
          created_at?: string
          game_title?: Database["public"]["Enums"]["game_title"] | null
          id?: string
          note?: string | null
          source?: string
        }
        Update: {
          alias_key?: string
          canonical_skill_id?: string
          created_at?: string
          game_title?: Database["public"]["Enums"]["game_title"] | null
          id?: string
          note?: string | null
          source?: string
        }
        Relationships: [
          {
            foreignKeyName: "skill_aliases_canonical_skill_id_fkey"
            columns: ["canonical_skill_id"]
            isOneToOne: false
            referencedRelation: "canonical_skills"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "skill_aliases_canonical_skill_id_fkey"
            columns: ["canonical_skill_id"]
            isOneToOne: false
            referencedRelation: "skill_signals_canonical"
            referencedColumns: ["canonical_skill_id"]
          },
        ]
      }
      skill_credentials: {
        Row: {
          attempts: number | null
          award_pathway: string
          course_id: string | null
          created_at: string
          credential_type: Database["public"]["Enums"]["credential_type"]
          credential_type_key: string | null
          duration_seconds: number | null
          expires_at: string | null
          external_reference_id: string | null
          game_title: Database["public"]["Enums"]["game_title"] | null
          id: string
          issued_at: string
          issuer: string | null
          issuer_app_slug: string | null
          lesson_id: string | null
          metadata: Json | null
          module_id: string | null
          passport_id: string
          score: number | null
          skills_verified: string[] | null
          source: string | null
          tenant_id: string | null
          title: string
          verification_hash: string
          xp_earned: number
        }
        ComputedFields: never
        Insert: {
          attempts?: number | null
          award_pathway?: string
          course_id?: string | null
          created_at?: string
          credential_type: Database["public"]["Enums"]["credential_type"]
          credential_type_key?: string | null
          duration_seconds?: number | null
          expires_at?: string | null
          external_reference_id?: string | null
          game_title?: Database["public"]["Enums"]["game_title"] | null
          id?: string
          issued_at?: string
          issuer?: string | null
          issuer_app_slug?: string | null
          lesson_id?: string | null
          metadata?: Json | null
          module_id?: string | null
          passport_id: string
          score?: number | null
          skills_verified?: string[] | null
          source?: string | null
          tenant_id?: string | null
          title: string
          verification_hash: string
          xp_earned?: number
        }
        Update: {
          attempts?: number | null
          award_pathway?: string
          course_id?: string | null
          created_at?: string
          credential_type?: Database["public"]["Enums"]["credential_type"]
          credential_type_key?: string | null
          duration_seconds?: number | null
          expires_at?: string | null
          external_reference_id?: string | null
          game_title?: Database["public"]["Enums"]["game_title"] | null
          id?: string
          issued_at?: string
          issuer?: string | null
          issuer_app_slug?: string | null
          lesson_id?: string | null
          metadata?: Json | null
          module_id?: string | null
          passport_id?: string
          score?: number | null
          skills_verified?: string[] | null
          source?: string | null
          tenant_id?: string | null
          title?: string
          verification_hash?: string
          xp_earned?: number
        }
        Relationships: [
          {
            foreignKeyName: "skill_credentials_credential_type_key_fkey"
            columns: ["credential_type_key"]
            isOneToOne: false
            referencedRelation: "credential_types"
            referencedColumns: ["type_key"]
          },
          {
            foreignKeyName: "skill_credentials_issuer_app_slug_fkey"
            columns: ["issuer_app_slug"]
            isOneToOne: false
            referencedRelation: "authorized_apps"
            referencedColumns: ["app_slug"]
          },
          {
            foreignKeyName: "skill_credentials_passport_id_fkey"
            columns: ["passport_id"]
            isOneToOne: false
            referencedRelation: "skill_passport"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "skill_credentials_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "public_communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "skill_credentials_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      skill_passport: {
        Row: {
          allow_recruiter_messages: boolean
          created_at: string
          id: string
          is_public: boolean
          passport_hash: string
          public_url_slug: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          allow_recruiter_messages?: boolean
          created_at?: string
          id?: string
          is_public?: boolean
          passport_hash: string
          public_url_slug?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          allow_recruiter_messages?: boolean
          created_at?: string
          id?: string
          is_public?: boolean
          passport_hash?: string
          public_url_slug?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      skill_signal_evidence_bases: {
        Row: {
          created_at: string
          evidence_basis: Database["public"]["Enums"]["evidence_basis"]
          id: string
          is_primary: boolean
          skill_signal_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          evidence_basis: Database["public"]["Enums"]["evidence_basis"]
          id?: string
          is_primary?: boolean
          skill_signal_id: string
        }
        Update: {
          created_at?: string
          evidence_basis?: Database["public"]["Enums"]["evidence_basis"]
          id?: string
          is_primary?: boolean
          skill_signal_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "skill_signal_evidence_bases_skill_signal_id_fkey"
            columns: ["skill_signal_id"]
            isOneToOne: false
            referencedRelation: "skill_signals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "skill_signal_evidence_bases_skill_signal_id_fkey"
            columns: ["skill_signal_id"]
            isOneToOne: false
            referencedRelation: "skill_signals_canonical"
            referencedColumns: ["id"]
          },
        ]
      }
      skill_signals: {
        Row: {
          completion_id: string | null
          confidence: number
          created_at: string
          id: string
          is_superseded: boolean
          observed_at: string
          provenance: NonNullable<Json>
          signal_strength_scheme: string
          signal_strength_value: string
          skill_key: string
          task_demonstration_id: string
          task_skill_mapping_id: string
          tenant_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completion_id?: string | null
          confidence?: number
          created_at?: string
          id?: string
          is_superseded?: boolean
          observed_at?: string
          provenance?: NonNullable<Json>
          signal_strength_scheme?: string
          signal_strength_value: string
          skill_key: string
          task_demonstration_id: string
          task_skill_mapping_id: string
          tenant_id?: string | null
          user_id: string
        }
        Update: {
          completion_id?: string | null
          confidence?: number
          created_at?: string
          id?: string
          is_superseded?: boolean
          observed_at?: string
          provenance?: NonNullable<Json>
          signal_strength_scheme?: string
          signal_strength_value?: string
          skill_key?: string
          task_demonstration_id?: string
          task_skill_mapping_id?: string
          tenant_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "skill_signals_completion_id_fkey"
            columns: ["completion_id"]
            isOneToOne: false
            referencedRelation: "user_work_order_completions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "skill_signals_task_demonstration_id_fkey"
            columns: ["task_demonstration_id"]
            isOneToOne: false
            referencedRelation: "task_demonstrations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "skill_signals_task_skill_mapping_id_fkey"
            columns: ["task_skill_mapping_id"]
            isOneToOne: false
            referencedRelation: "task_skill_mappings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "skill_signals_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "public_communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "skill_signals_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      skill_verification_signals: {
        Row: {
          created_at: string
          id: string
          skill_signal_id: string
          skill_verification_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          skill_signal_id: string
          skill_verification_id: string
        }
        Update: {
          created_at?: string
          id?: string
          skill_signal_id?: string
          skill_verification_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "skill_verification_signals_skill_signal_id_fkey"
            columns: ["skill_signal_id"]
            isOneToOne: false
            referencedRelation: "skill_signals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "skill_verification_signals_skill_signal_id_fkey"
            columns: ["skill_signal_id"]
            isOneToOne: false
            referencedRelation: "skill_signals_canonical"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "skill_verification_signals_skill_verification_id_fkey"
            columns: ["skill_verification_id"]
            isOneToOne: false
            referencedRelation: "skill_verifications"
            referencedColumns: ["id"]
          },
        ]
      }
      skill_verifications: {
        Row: {
          created_at: string
          expires_at: string | null
          id: string
          notes: string | null
          revocation_reason: string | null
          revoked_at: string | null
          skill_key: string
          tenant_id: string | null
          user_id: string
          verification_policy_ref: string
          verified_at: string
          verified_by: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at?: string | null
          id?: string
          notes?: string | null
          revocation_reason?: string | null
          revoked_at?: string | null
          skill_key: string
          tenant_id?: string | null
          user_id: string
          verification_policy_ref: string
          verified_at?: string
          verified_by: string
        }
        Update: {
          created_at?: string
          expires_at?: string | null
          id?: string
          notes?: string | null
          revocation_reason?: string | null
          revoked_at?: string | null
          skill_key?: string
          tenant_id?: string | null
          user_id?: string
          verification_policy_ref?: string
          verified_at?: string
          verified_by?: string
        }
        Relationships: [
          {
            foreignKeyName: "skill_verifications_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "public_communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "skill_verifications_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      skills_taxonomy: {
        Row: {
          category: string
          created_at: string
          description: string | null
          game_title: Database["public"]["Enums"]["game_title"]
          id: string
          is_active: boolean
          skill_key: string
          skill_name: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          category: string
          created_at?: string
          description?: string | null
          game_title: Database["public"]["Enums"]["game_title"]
          id?: string
          is_active?: boolean
          skill_key: string
          skill_name: string
          sort_order?: number
        }
        Update: {
          category?: string
          created_at?: string
          description?: string | null
          game_title?: Database["public"]["Enums"]["game_title"]
          id?: string
          is_active?: boolean
          skill_key?: string
          skill_name?: string
          sort_order?: number
        }
        Relationships: []
      }
      studio_rate_limit: {
        Row: {
          request_count: number
          token_hash: string
          window_start: string
        }
        ComputedFields: never
        Insert: {
          request_count?: number
          token_hash: string
          window_start: string
        }
        Update: {
          request_count?: number
          token_hash?: string
          window_start?: string
        }
        Relationships: []
      }
      studio_submissions: {
        Row: {
          app_id: string
          application_key: string | null
          created_at: string
          description: string | null
          destinations: string[]
          generated_work_order_id: string | null
          id: string
          idempotency_key: string
          manifest_summary: Json | null
          package_path: string
          package_size_bytes: number | null
          request_work_order_creation: boolean
          review_note: string | null
          review_status: string
          reviewed_at: string | null
          reviewed_by: string | null
          scorm_course_id: string | null
          scorm_version: string
          source_work_order_ids: string[]
          submission_type: string
          tenant_id: string
          title: string
          updated_at: string
          validation_errors: Json | null
          validation_status: string
        }
        ComputedFields: never
        Insert: {
          app_id: string
          application_key?: string | null
          created_at?: string
          description?: string | null
          destinations?: string[]
          generated_work_order_id?: string | null
          id?: string
          idempotency_key: string
          manifest_summary?: Json | null
          package_path: string
          package_size_bytes?: number | null
          request_work_order_creation?: boolean
          review_note?: string | null
          review_status?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          scorm_course_id?: string | null
          scorm_version?: string
          source_work_order_ids?: string[]
          submission_type?: string
          tenant_id: string
          title: string
          updated_at?: string
          validation_errors?: Json | null
          validation_status?: string
        }
        Update: {
          app_id?: string
          application_key?: string | null
          created_at?: string
          description?: string | null
          destinations?: string[]
          generated_work_order_id?: string | null
          id?: string
          idempotency_key?: string
          manifest_summary?: Json | null
          package_path?: string
          package_size_bytes?: number | null
          request_work_order_creation?: boolean
          review_note?: string | null
          review_status?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          scorm_course_id?: string | null
          scorm_version?: string
          source_work_order_ids?: string[]
          submission_type?: string
          tenant_id?: string
          title?: string
          updated_at?: string
          validation_errors?: Json | null
          validation_status?: string
        }
        Relationships: [
          {
            foreignKeyName: "studio_submissions_app_id_fkey"
            columns: ["app_id"]
            isOneToOne: false
            referencedRelation: "authorized_apps"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "studio_submissions_generated_work_order_id_fkey"
            columns: ["generated_work_order_id"]
            isOneToOne: false
            referencedRelation: "public_work_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "studio_submissions_generated_work_order_id_fkey"
            columns: ["generated_work_order_id"]
            isOneToOne: false
            referencedRelation: "skill_signals_canonical"
            referencedColumns: ["work_order_id"]
          },
          {
            foreignKeyName: "studio_submissions_generated_work_order_id_fkey"
            columns: ["generated_work_order_id"]
            isOneToOne: false
            referencedRelation: "work_order_migration_readiness"
            referencedColumns: ["work_order_id"]
          },
          {
            foreignKeyName: "studio_submissions_generated_work_order_id_fkey"
            columns: ["generated_work_order_id"]
            isOneToOne: false
            referencedRelation: "work_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "studio_submissions_scorm_course_id_fkey"
            columns: ["scorm_course_id"]
            isOneToOne: false
            referencedRelation: "scorm_courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "studio_submissions_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "public_communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "studio_submissions_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      studio_tokens: {
        Row: {
          app_id: string
          created_at: string
          expires_at: string
          id: string
          include_descendants: boolean
          issued_to: string | null
          last_used_at: string | null
          request_count: number
          revoked_at: string | null
          revoked_reason: string | null
          scopes: string[]
          tenant_id: string
          token_hash: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          app_id: string
          created_at?: string
          expires_at: string
          id?: string
          include_descendants?: boolean
          issued_to?: string | null
          last_used_at?: string | null
          request_count?: number
          revoked_at?: string | null
          revoked_reason?: string | null
          scopes?: string[]
          tenant_id: string
          token_hash: string
          updated_at?: string
        }
        Update: {
          app_id?: string
          created_at?: string
          expires_at?: string
          id?: string
          include_descendants?: boolean
          issued_to?: string | null
          last_used_at?: string | null
          request_count?: number
          revoked_at?: string | null
          revoked_reason?: string | null
          scopes?: string[]
          tenant_id?: string
          token_hash?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "studio_tokens_app_id_fkey"
            columns: ["app_id"]
            isOneToOne: false
            referencedRelation: "authorized_apps"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "studio_tokens_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "public_communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "studio_tokens_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      system_audit_logs: {
        Row: {
          action: string
          actor_id: string | null
          created_at: string
          details: Json | null
          id: string
          ip_address: string | null
          resource_id: string | null
          resource_type: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          created_at?: string
          details?: Json | null
          id?: string
          ip_address?: string | null
          resource_id?: string | null
          resource_type: string
        }
        Update: {
          action?: string
          actor_id?: string | null
          created_at?: string
          details?: Json | null
          id?: string
          ip_address?: string | null
          resource_id?: string | null
          resource_type?: string
        }
        Relationships: []
      }
      task_demonstrations: {
        Row: {
          completion_id: string
          computed_note: NonNullable<Json>
          created_at: string
          demonstrated_at: string | null
          id: string
          review_completed_at: string | null
          reviewed_by: string | null
          status: Database["public"]["Enums"]["demonstration_status"]
          task_id: string
          tenant_id: string | null
          updated_at: string
          user_id: string
          work_order_id: string
        }
        ComputedFields: never
        Insert: {
          completion_id: string
          computed_note?: NonNullable<Json>
          created_at?: string
          demonstrated_at?: string | null
          id?: string
          review_completed_at?: string | null
          reviewed_by?: string | null
          status?: Database["public"]["Enums"]["demonstration_status"]
          task_id: string
          tenant_id?: string | null
          updated_at?: string
          user_id: string
          work_order_id: string
        }
        Update: {
          completion_id?: string
          computed_note?: NonNullable<Json>
          created_at?: string
          demonstrated_at?: string | null
          id?: string
          review_completed_at?: string | null
          reviewed_by?: string | null
          status?: Database["public"]["Enums"]["demonstration_status"]
          task_id?: string
          tenant_id?: string | null
          updated_at?: string
          user_id?: string
          work_order_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "task_demonstrations_completion_id_fkey"
            columns: ["completion_id"]
            isOneToOne: false
            referencedRelation: "user_work_order_completions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "task_demonstrations_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "work_order_tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "task_demonstrations_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "public_communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "task_demonstrations_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "task_demonstrations_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "public_work_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "task_demonstrations_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "skill_signals_canonical"
            referencedColumns: ["work_order_id"]
          },
          {
            foreignKeyName: "task_demonstrations_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_order_migration_readiness"
            referencedColumns: ["work_order_id"]
          },
          {
            foreignKeyName: "task_demonstrations_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      task_skill_mappings: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          canonical_skill_id: string | null
          created_at: string
          direct_evidence_bases: Database["public"]["Enums"]["evidence_basis"][]
          expected_evidence_basis: Database["public"]["Enums"]["evidence_basis"][]
          id: string
          is_active: boolean
          mapping_version: number
          max_signal_strength: string
          rationale: string | null
          relationship: Database["public"]["Enums"]["skill_relationship"]
          skill_key: string
          supporting_evidence_bases: Database["public"]["Enums"]["evidence_basis"][]
          task_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          canonical_skill_id?: string | null
          created_at?: string
          direct_evidence_bases?: Database["public"]["Enums"]["evidence_basis"][]
          expected_evidence_basis?: Database["public"]["Enums"]["evidence_basis"][]
          id?: string
          is_active?: boolean
          mapping_version?: number
          max_signal_strength?: string
          rationale?: string | null
          relationship?: Database["public"]["Enums"]["skill_relationship"]
          skill_key: string
          supporting_evidence_bases?: Database["public"]["Enums"]["evidence_basis"][]
          task_id: string
          updated_at?: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          canonical_skill_id?: string | null
          created_at?: string
          direct_evidence_bases?: Database["public"]["Enums"]["evidence_basis"][]
          expected_evidence_basis?: Database["public"]["Enums"]["evidence_basis"][]
          id?: string
          is_active?: boolean
          mapping_version?: number
          max_signal_strength?: string
          rationale?: string | null
          relationship?: Database["public"]["Enums"]["skill_relationship"]
          skill_key?: string
          supporting_evidence_bases?: Database["public"]["Enums"]["evidence_basis"][]
          task_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "task_skill_mappings_canonical_skill_id_fkey"
            columns: ["canonical_skill_id"]
            isOneToOne: false
            referencedRelation: "canonical_skills"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "task_skill_mappings_canonical_skill_id_fkey"
            columns: ["canonical_skill_id"]
            isOneToOne: false
            referencedRelation: "skill_signals_canonical"
            referencedColumns: ["canonical_skill_id"]
          },
          {
            foreignKeyName: "task_skill_mappings_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "work_order_tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      telemetry_sessions: {
        Row: {
          completed_at: string | null
          final_score: number | null
          id: string
          raw_data: Json | null
          started_at: string
          tenant_id: string | null
          user_id: string
          work_order_id: string | null
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          final_score?: number | null
          id?: string
          raw_data?: Json | null
          started_at?: string
          tenant_id?: string | null
          user_id: string
          work_order_id?: string | null
        }
        Update: {
          completed_at?: string | null
          final_score?: number | null
          id?: string
          raw_data?: Json | null
          started_at?: string
          tenant_id?: string | null
          user_id?: string
          work_order_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "telemetry_sessions_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "public_communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "telemetry_sessions_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "telemetry_sessions_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "public_work_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "telemetry_sessions_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "skill_signals_canonical"
            referencedColumns: ["work_order_id"]
          },
          {
            foreignKeyName: "telemetry_sessions_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_order_migration_readiness"
            referencedColumns: ["work_order_id"]
          },
          {
            foreignKeyName: "telemetry_sessions_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      tenant_course_curation: {
        Row: {
          added_at: string
          added_by: string | null
          course_id: string
          included: boolean
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          added_at?: string
          added_by?: string | null
          course_id: string
          included?: boolean
          tenant_id: string
        }
        Update: {
          added_at?: string
          added_by?: string | null
          course_id?: string
          included?: boolean
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tenant_course_curation_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tenant_course_curation_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "public_communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tenant_course_curation_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      tenant_event_curation: {
        Row: {
          added_at: string
          added_by: string | null
          event_id: string
          included: boolean
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          added_at?: string
          added_by?: string | null
          event_id: string
          included?: boolean
          tenant_id: string
        }
        Update: {
          added_at?: string
          added_by?: string | null
          event_id?: string
          included?: boolean
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tenant_event_curation_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tenant_event_curation_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "public_communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tenant_event_curation_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      tenant_program_offerings: {
        Row: {
          created_at: string
          enabled: boolean
          program_id: string
          schedule_notes: string | null
          tenant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          enabled?: boolean
          program_id: string
          schedule_notes?: string | null
          tenant_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          enabled?: boolean
          program_id?: string
          schedule_notes?: string | null
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tenant_program_offerings_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tenant_program_offerings_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "public_communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tenant_program_offerings_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      tenant_work_order_curation: {
        Row: {
          added_at: string
          added_by: string | null
          included: boolean
          tenant_id: string
          work_order_id: string
        }
        ComputedFields: never
        Insert: {
          added_at?: string
          added_by?: string | null
          included?: boolean
          tenant_id: string
          work_order_id: string
        }
        Update: {
          added_at?: string
          added_by?: string | null
          included?: boolean
          tenant_id?: string
          work_order_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tenant_work_order_curation_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "public_communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tenant_work_order_curation_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tenant_work_order_curation_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "public_work_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tenant_work_order_curation_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "skill_signals_canonical"
            referencedColumns: ["work_order_id"]
          },
          {
            foreignKeyName: "tenant_work_order_curation_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_order_migration_readiness"
            referencedColumns: ["work_order_id"]
          },
          {
            foreignKeyName: "tenant_work_order_curation_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      tenants: {
        Row: {
          accent_color: string | null
          approval_status: Database["public"]["Enums"]["community_approval_status"]
          brand_color: string
          category_type:
            | Database["public"]["Enums"]["community_category_type"]
            | null
          cover_image_url: string | null
          created_at: string
          dba: string | null
          description: string | null
          favicon_url: string | null
          font_body: string | null
          font_heading: string | null
          game_titles: Database["public"]["Enums"]["game_title"][] | null
          hierarchy_level: number
          hq_city: string | null
          hq_country: string | null
          hq_state: string | null
          hq_street: string | null
          hq_zip: string | null
          id: string
          industries: string[]
          is_verified: boolean
          legal_name: string | null
          location: string | null
          logo_dark_url: string | null
          logo_url: string | null
          member_count: number
          name: string
          nav_app_name: string | null
          og_image_url: string | null
          owner_id: string | null
          parent_tenant_id: string | null
          play_synced_at: string | null
          play_tenant_id: string | null
          primary_contact_email: string | null
          primary_contact_name: string | null
          primary_contact_phone: string | null
          privacy_url: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          reviewer_notes: string | null
          scorm_destinations: Json | null
          setup_completed_at: string | null
          setup_step: number
          slug: string
          submitted_at: string | null
          support_email: string | null
          tagline: string | null
          terms_url: string | null
          website_url: string | null
        }
        ComputedFields: never
        Insert: {
          accent_color?: string | null
          approval_status?: Database["public"]["Enums"]["community_approval_status"]
          brand_color?: string
          category_type?:
            | Database["public"]["Enums"]["community_category_type"]
            | null
          cover_image_url?: string | null
          created_at?: string
          dba?: string | null
          description?: string | null
          favicon_url?: string | null
          font_body?: string | null
          font_heading?: string | null
          game_titles?: Database["public"]["Enums"]["game_title"][] | null
          hierarchy_level?: number
          hq_city?: string | null
          hq_country?: string | null
          hq_state?: string | null
          hq_street?: string | null
          hq_zip?: string | null
          id?: string
          industries?: string[]
          is_verified?: boolean
          legal_name?: string | null
          location?: string | null
          logo_dark_url?: string | null
          logo_url?: string | null
          member_count?: number
          name: string
          nav_app_name?: string | null
          og_image_url?: string | null
          owner_id?: string | null
          parent_tenant_id?: string | null
          play_synced_at?: string | null
          play_tenant_id?: string | null
          primary_contact_email?: string | null
          primary_contact_name?: string | null
          primary_contact_phone?: string | null
          privacy_url?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          reviewer_notes?: string | null
          scorm_destinations?: Json | null
          setup_completed_at?: string | null
          setup_step?: number
          slug: string
          submitted_at?: string | null
          support_email?: string | null
          tagline?: string | null
          terms_url?: string | null
          website_url?: string | null
        }
        Update: {
          accent_color?: string | null
          approval_status?: Database["public"]["Enums"]["community_approval_status"]
          brand_color?: string
          category_type?:
            | Database["public"]["Enums"]["community_category_type"]
            | null
          cover_image_url?: string | null
          created_at?: string
          dba?: string | null
          description?: string | null
          favicon_url?: string | null
          font_body?: string | null
          font_heading?: string | null
          game_titles?: Database["public"]["Enums"]["game_title"][] | null
          hierarchy_level?: number
          hq_city?: string | null
          hq_country?: string | null
          hq_state?: string | null
          hq_street?: string | null
          hq_zip?: string | null
          id?: string
          industries?: string[]
          is_verified?: boolean
          legal_name?: string | null
          location?: string | null
          logo_dark_url?: string | null
          logo_url?: string | null
          member_count?: number
          name?: string
          nav_app_name?: string | null
          og_image_url?: string | null
          owner_id?: string | null
          parent_tenant_id?: string | null
          play_synced_at?: string | null
          play_tenant_id?: string | null
          primary_contact_email?: string | null
          primary_contact_name?: string | null
          primary_contact_phone?: string | null
          privacy_url?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          reviewer_notes?: string | null
          scorm_destinations?: Json | null
          setup_completed_at?: string | null
          setup_step?: number
          slug?: string
          submitted_at?: string | null
          support_email?: string | null
          tagline?: string | null
          terms_url?: string | null
          website_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tenants_parent_tenant_id_fkey"
            columns: ["parent_tenant_id"]
            isOneToOne: false
            referencedRelation: "public_communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tenants_parent_tenant_id_fkey"
            columns: ["parent_tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      tutor_conversations: {
        Row: {
          context_id: string | null
          context_type: string
          created_at: string
          game_title: string | null
          id: string
          is_active: boolean
          message_count: number
          tenant_id: string | null
          title: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          context_id?: string | null
          context_type?: string
          created_at?: string
          game_title?: string | null
          id?: string
          is_active?: boolean
          message_count?: number
          tenant_id?: string | null
          title?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          context_id?: string | null
          context_type?: string
          created_at?: string
          game_title?: string | null
          id?: string
          is_active?: boolean
          message_count?: number
          tenant_id?: string | null
          title?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tutor_conversations_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "public_communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tutor_conversations_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      tutor_messages: {
        Row: {
          content: string
          conversation_id: string
          created_at: string
          id: string
          metadata: Json | null
          role: string
        }
        ComputedFields: never
        Insert: {
          content: string
          conversation_id: string
          created_at?: string
          id?: string
          metadata?: Json | null
          role: string
        }
        Update: {
          content?: string
          conversation_id?: string
          created_at?: string
          id?: string
          metadata?: Json | null
          role?: string
        }
        Relationships: [
          {
            foreignKeyName: "tutor_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "tutor_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      user_achievements: {
        Row: {
          achievement_id: string
          earned_at: string
          id: string
          metadata: Json | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          achievement_id: string
          earned_at?: string
          id?: string
          metadata?: Json | null
          user_id: string
        }
        Update: {
          achievement_id?: string
          earned_at?: string
          id?: string
          metadata?: Json | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_achievements_achievement_id_fkey"
            columns: ["achievement_id"]
            isOneToOne: false
            referencedRelation: "achievements"
            referencedColumns: ["id"]
          },
        ]
      }
      user_active_tenant: {
        Row: {
          tenant_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          tenant_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          tenant_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_active_tenant_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "public_communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_active_tenant_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      user_addresses: {
        Row: {
          city: string
          created_at: string
          customer_id: string | null
          discord_id: string | null
          full_name: string
          id: string
          is_validated: boolean
          override_code_id: string | null
          smarty_response: Json | null
          state: string
          street_address: string
          tenant_id: string | null
          updated_at: string
          user_id: string
          zip_code: string
        }
        ComputedFields: never
        Insert: {
          city: string
          created_at?: string
          customer_id?: string | null
          discord_id?: string | null
          full_name: string
          id?: string
          is_validated?: boolean
          override_code_id?: string | null
          smarty_response?: Json | null
          state: string
          street_address: string
          tenant_id?: string | null
          updated_at?: string
          user_id: string
          zip_code: string
        }
        Update: {
          city?: string
          created_at?: string
          customer_id?: string | null
          discord_id?: string | null
          full_name?: string
          id?: string
          is_validated?: boolean
          override_code_id?: string | null
          smarty_response?: Json | null
          state?: string
          street_address?: string
          tenant_id?: string | null
          updated_at?: string
          user_id?: string
          zip_code?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_addresses_override_code_id_fkey"
            columns: ["override_code_id"]
            isOneToOne: false
            referencedRelation: "registration_codes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_addresses_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "public_communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_addresses_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      user_badges: {
        Row: {
          badge_id: string
          earned_at: string
          game_title: Database["public"]["Enums"]["game_title"] | null
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          badge_id: string
          earned_at?: string
          game_title?: Database["public"]["Enums"]["game_title"] | null
          id?: string
          user_id: string
        }
        Update: {
          badge_id?: string
          earned_at?: string
          game_title?: Database["public"]["Enums"]["game_title"] | null
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_badges_badge_id_fkey"
            columns: ["badge_id"]
            isOneToOne: false
            referencedRelation: "badges"
            referencedColumns: ["id"]
          },
        ]
      }
      user_course_enrollments: {
        Row: {
          completed_at: string | null
          course_id: string
          current_lesson_id: string | null
          current_module_id: string | null
          enrolled_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          course_id: string
          current_lesson_id?: string | null
          current_module_id?: string | null
          enrolled_at?: string
          id?: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          course_id?: string
          current_lesson_id?: string | null
          current_module_id?: string | null
          enrolled_at?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_course_enrollments_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_course_enrollments_current_lesson_id_fkey"
            columns: ["current_lesson_id"]
            isOneToOne: false
            referencedRelation: "lessons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_course_enrollments_current_lesson_id_fkey"
            columns: ["current_lesson_id"]
            isOneToOne: false
            referencedRelation: "public_lesson_outlines"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_course_enrollments_current_module_id_fkey"
            columns: ["current_module_id"]
            isOneToOne: false
            referencedRelation: "modules"
            referencedColumns: ["id"]
          },
        ]
      }
      user_discord_connections: {
        Row: {
          access_token: string
          connected_at: string
          created_at: string
          discord_accent_color: number | null
          discord_avatar_hash: string | null
          discord_banner_hash: string | null
          discord_discriminator: string | null
          discord_global_name: string | null
          discord_id: string
          discord_username: string
          id: string
          is_active: boolean
          last_synced_at: string | null
          refresh_token: string
          scopes: string[]
          token_expires_at: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          access_token: string
          connected_at?: string
          created_at?: string
          discord_accent_color?: number | null
          discord_avatar_hash?: string | null
          discord_banner_hash?: string | null
          discord_discriminator?: string | null
          discord_global_name?: string | null
          discord_id: string
          discord_username: string
          id?: string
          is_active?: boolean
          last_synced_at?: string | null
          refresh_token: string
          scopes?: string[]
          token_expires_at: string
          updated_at?: string
          user_id: string
        }
        Update: {
          access_token?: string
          connected_at?: string
          created_at?: string
          discord_accent_color?: number | null
          discord_avatar_hash?: string | null
          discord_banner_hash?: string | null
          discord_discriminator?: string | null
          discord_global_name?: string | null
          discord_id?: string
          discord_username?: string
          id?: string
          is_active?: boolean
          last_synced_at?: string | null
          refresh_token?: string
          scopes?: string[]
          token_expires_at?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_game_stats: {
        Row: {
          best_score: number | null
          created_at: string
          game_title: Database["public"]["Enums"]["game_title"]
          id: string
          last_played_at: string | null
          total_play_time_minutes: number
          total_score: number
          total_sessions: number
          updated_at: string
          user_id: string
          work_orders_completed: number
        }
        ComputedFields: never
        Insert: {
          best_score?: number | null
          created_at?: string
          game_title: Database["public"]["Enums"]["game_title"]
          id?: string
          last_played_at?: string | null
          total_play_time_minutes?: number
          total_score?: number
          total_sessions?: number
          updated_at?: string
          user_id: string
          work_orders_completed?: number
        }
        Update: {
          best_score?: number | null
          created_at?: string
          game_title?: Database["public"]["Enums"]["game_title"]
          id?: string
          last_played_at?: string | null
          total_play_time_minutes?: number
          total_score?: number
          total_sessions?: number
          updated_at?: string
          user_id?: string
          work_orders_completed?: number
        }
        Relationships: []
      }
      user_invitations: {
        Row: {
          accepted_at: string | null
          created_at: string
          email: string
          expires_at: string
          id: string
          invited_by: string
          role: Database["public"]["Enums"]["app_role"]
          status: Database["public"]["Enums"]["invitation_status"]
          tenant_id: string | null
          username: string | null
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          created_at?: string
          email: string
          expires_at?: string
          id?: string
          invited_by: string
          role?: Database["public"]["Enums"]["app_role"]
          status?: Database["public"]["Enums"]["invitation_status"]
          tenant_id?: string | null
          username?: string | null
        }
        Update: {
          accepted_at?: string | null
          created_at?: string
          email?: string
          expires_at?: string
          id?: string
          invited_by?: string
          role?: Database["public"]["Enums"]["app_role"]
          status?: Database["public"]["Enums"]["invitation_status"]
          tenant_id?: string | null
          username?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "user_invitations_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "public_communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_invitations_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      user_lesson_progress: {
        Row: {
          attempts: number
          completed_at: string | null
          created_at: string
          id: string
          lesson_id: string
          score: number | null
          started_at: string | null
          status: Database["public"]["Enums"]["progress_status"]
          updated_at: string
          user_id: string
          xp_earned: number
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          completed_at?: string | null
          created_at?: string
          id?: string
          lesson_id: string
          score?: number | null
          started_at?: string | null
          status?: Database["public"]["Enums"]["progress_status"]
          updated_at?: string
          user_id: string
          xp_earned?: number
        }
        Update: {
          attempts?: number
          completed_at?: string | null
          created_at?: string
          id?: string
          lesson_id?: string
          score?: number | null
          started_at?: string | null
          status?: Database["public"]["Enums"]["progress_status"]
          updated_at?: string
          user_id?: string
          xp_earned?: number
        }
        Relationships: [
          {
            foreignKeyName: "user_lesson_progress_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "lessons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_lesson_progress_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "public_lesson_outlines"
            referencedColumns: ["id"]
          },
        ]
      }
      user_notifications: {
        Row: {
          accent_color: string | null
          created_at: string
          icon_name: string | null
          id: string
          is_read: boolean
          link_url: string | null
          message: string | null
          metadata: Json | null
          title: string
          type: Database["public"]["Enums"]["notification_type"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          accent_color?: string | null
          created_at?: string
          icon_name?: string | null
          id?: string
          is_read?: boolean
          link_url?: string | null
          message?: string | null
          metadata?: Json | null
          title: string
          type?: Database["public"]["Enums"]["notification_type"]
          user_id: string
        }
        Update: {
          accent_color?: string | null
          created_at?: string
          icon_name?: string | null
          id?: string
          is_read?: boolean
          link_url?: string | null
          message?: string | null
          metadata?: Json | null
          title?: string
          type?: Database["public"]["Enums"]["notification_type"]
          user_id?: string
        }
        Relationships: []
      }
      user_points: {
        Row: {
          amount: number
          award_pathway: string
          created_at: string
          description: string | null
          event_key: string | null
          id: string
          origin_site: string
          points_type: Database["public"]["Enums"]["points_type"]
          program_id: string | null
          reverses_entry_id: string | null
          source_id: string | null
          source_type: Database["public"]["Enums"]["source_type"]
          tenant_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          award_pathway?: string
          created_at?: string
          description?: string | null
          event_key?: string | null
          id?: string
          origin_site?: string
          points_type?: Database["public"]["Enums"]["points_type"]
          program_id?: string | null
          reverses_entry_id?: string | null
          source_id?: string | null
          source_type: Database["public"]["Enums"]["source_type"]
          tenant_id?: string | null
          user_id: string
        }
        Update: {
          amount?: number
          award_pathway?: string
          created_at?: string
          description?: string | null
          event_key?: string | null
          id?: string
          origin_site?: string
          points_type?: Database["public"]["Enums"]["points_type"]
          program_id?: string | null
          reverses_entry_id?: string | null
          source_id?: string | null
          source_type?: Database["public"]["Enums"]["source_type"]
          tenant_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_points_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_points_reverses_entry_id_fkey"
            columns: ["reverses_entry_id"]
            isOneToOne: false
            referencedRelation: "user_points"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_points_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "public_communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_points_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      user_task_progress: {
        Row: {
          completed_at: string | null
          created_at: string
          id: string
          is_completed: boolean
          metadata: Json | null
          updated_at: string
          user_id: string
          work_order_id: string
          work_order_task_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          id?: string
          is_completed?: boolean
          metadata?: Json | null
          updated_at?: string
          user_id: string
          work_order_id: string
          work_order_task_id: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          id?: string
          is_completed?: boolean
          metadata?: Json | null
          updated_at?: string
          user_id?: string
          work_order_id?: string
          work_order_task_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_task_progress_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "public_work_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_task_progress_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "skill_signals_canonical"
            referencedColumns: ["work_order_id"]
          },
          {
            foreignKeyName: "user_task_progress_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_order_migration_readiness"
            referencedColumns: ["work_order_id"]
          },
          {
            foreignKeyName: "user_task_progress_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_task_progress_work_order_task_id_fkey"
            columns: ["work_order_task_id"]
            isOneToOne: false
            referencedRelation: "work_order_tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      user_work_order_completions: {
        Row: {
          attempt_number: number
          causation_event_id: string | null
          completed_at: string | null
          created_at: string
          id: string
          metadata: Json | null
          origin_site: string
          score: number | null
          started_at: string
          status: Database["public"]["Enums"]["completion_status"]
          user_id: string
          work_order_id: string
          xp_awarded: number | null
        }
        ComputedFields: never
        Insert: {
          attempt_number?: number
          causation_event_id?: string | null
          completed_at?: string | null
          created_at?: string
          id?: string
          metadata?: Json | null
          origin_site?: string
          score?: number | null
          started_at?: string
          status?: Database["public"]["Enums"]["completion_status"]
          user_id: string
          work_order_id: string
          xp_awarded?: number | null
        }
        Update: {
          attempt_number?: number
          causation_event_id?: string | null
          completed_at?: string | null
          created_at?: string
          id?: string
          metadata?: Json | null
          origin_site?: string
          score?: number | null
          started_at?: string
          status?: Database["public"]["Enums"]["completion_status"]
          user_id?: string
          work_order_id?: string
          xp_awarded?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "user_work_order_completions_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "public_work_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_work_order_completions_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "skill_signals_canonical"
            referencedColumns: ["work_order_id"]
          },
          {
            foreignKeyName: "user_work_order_completions_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_order_migration_readiness"
            referencedColumns: ["work_order_id"]
          },
          {
            foreignKeyName: "user_work_order_completions_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      webhook_delivery_log: {
        Row: {
          attempt_number: number
          created_at: string
          delivered_at: string | null
          event_type: string
          id: string
          payload: NonNullable<Json>
          response_body: string | null
          status_code: number | null
          subscription_id: string
        }
        ComputedFields: never
        Insert: {
          attempt_number?: number
          created_at?: string
          delivered_at?: string | null
          event_type: string
          id?: string
          payload?: NonNullable<Json>
          response_body?: string | null
          status_code?: number | null
          subscription_id: string
        }
        Update: {
          attempt_number?: number
          created_at?: string
          delivered_at?: string | null
          event_type?: string
          id?: string
          payload?: NonNullable<Json>
          response_body?: string | null
          status_code?: number | null
          subscription_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "webhook_delivery_log_subscription_id_fkey"
            columns: ["subscription_id"]
            isOneToOne: false
            referencedRelation: "webhook_subscriptions"
            referencedColumns: ["id"]
          },
        ]
      }
      webhook_subscriptions: {
        Row: {
          app_slug: string
          approved_at: string | null
          approved_by: string | null
          approved_url: string | null
          created_at: string
          events: string[]
          id: string
          is_active: boolean
          secret: string
          tenant_id: string | null
          updated_at: string
          webhook_url: string
        }
        ComputedFields: never
        Insert: {
          app_slug: string
          approved_at?: string | null
          approved_by?: string | null
          approved_url?: string | null
          created_at?: string
          events?: string[]
          id?: string
          is_active?: boolean
          secret: string
          tenant_id?: string | null
          updated_at?: string
          webhook_url: string
        }
        Update: {
          app_slug?: string
          approved_at?: string | null
          approved_by?: string | null
          approved_url?: string | null
          created_at?: string
          events?: string[]
          id?: string
          is_active?: boolean
          secret?: string
          tenant_id?: string | null
          updated_at?: string
          webhook_url?: string
        }
        Relationships: [
          {
            foreignKeyName: "webhook_subscriptions_app_slug_fkey"
            columns: ["app_slug"]
            isOneToOne: false
            referencedRelation: "authorized_apps"
            referencedColumns: ["app_slug"]
          },
          {
            foreignKeyName: "webhook_subscriptions_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "public_communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "webhook_subscriptions_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      work_order_assignments: {
        Row: {
          assigned_at: string
          assigned_by: string
          id: string
          notes: string | null
          tenant_id: string
          user_id: string | null
          work_order_id: string
        }
        ComputedFields: never
        Insert: {
          assigned_at?: string
          assigned_by: string
          id?: string
          notes?: string | null
          tenant_id: string
          user_id?: string | null
          work_order_id: string
        }
        Update: {
          assigned_at?: string
          assigned_by?: string
          id?: string
          notes?: string | null
          tenant_id?: string
          user_id?: string | null
          work_order_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "work_order_assignments_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "public_communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "work_order_assignments_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "work_order_assignments_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "public_work_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "work_order_assignments_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "skill_signals_canonical"
            referencedColumns: ["work_order_id"]
          },
          {
            foreignKeyName: "work_order_assignments_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_order_migration_readiness"
            referencedColumns: ["work_order_id"]
          },
          {
            foreignKeyName: "work_order_assignments_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      work_order_evidence: {
        Row: {
          completion_id: string
          created_at: string
          file_name: string
          file_size: number
          file_type: string
          file_url: string
          id: string
          metadata: Json | null
          review_status: Database["public"]["Enums"]["evidence_review_status"]
          reviewed_at: string | null
          reviewed_by: string | null
          reviewer_notes: string | null
          tenant_id: string | null
          uploaded_at: string
          user_id: string
          work_order_id: string
        }
        ComputedFields: never
        Insert: {
          completion_id: string
          created_at?: string
          file_name: string
          file_size: number
          file_type: string
          file_url: string
          id?: string
          metadata?: Json | null
          review_status?: Database["public"]["Enums"]["evidence_review_status"]
          reviewed_at?: string | null
          reviewed_by?: string | null
          reviewer_notes?: string | null
          tenant_id?: string | null
          uploaded_at?: string
          user_id: string
          work_order_id: string
        }
        Update: {
          completion_id?: string
          created_at?: string
          file_name?: string
          file_size?: number
          file_type?: string
          file_url?: string
          id?: string
          metadata?: Json | null
          review_status?: Database["public"]["Enums"]["evidence_review_status"]
          reviewed_at?: string | null
          reviewed_by?: string | null
          reviewer_notes?: string | null
          tenant_id?: string | null
          uploaded_at?: string
          user_id?: string
          work_order_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "work_order_evidence_completion_id_fkey"
            columns: ["completion_id"]
            isOneToOne: false
            referencedRelation: "user_work_order_completions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "work_order_evidence_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "public_communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "work_order_evidence_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "work_order_evidence_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "public_work_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "work_order_evidence_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "skill_signals_canonical"
            referencedColumns: ["work_order_id"]
          },
          {
            foreignKeyName: "work_order_evidence_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_order_migration_readiness"
            referencedColumns: ["work_order_id"]
          },
          {
            foreignKeyName: "work_order_evidence_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      work_order_migration_maturity: {
        Row: {
          created_at: string
          id: string
          level1_approved_at: string | null
          level1_approved_by: string | null
          level2_approved_at: string | null
          level2_approved_by: string | null
          level3_approved_at: string | null
          level3_approved_by: string | null
          review_note: string | null
          updated_at: string
          work_order_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          level1_approved_at?: string | null
          level1_approved_by?: string | null
          level2_approved_at?: string | null
          level2_approved_by?: string | null
          level3_approved_at?: string | null
          level3_approved_by?: string | null
          review_note?: string | null
          updated_at?: string
          work_order_id: string
        }
        Update: {
          created_at?: string
          id?: string
          level1_approved_at?: string | null
          level1_approved_by?: string | null
          level2_approved_at?: string | null
          level2_approved_by?: string | null
          level3_approved_at?: string | null
          level3_approved_by?: string | null
          review_note?: string | null
          updated_at?: string
          work_order_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "work_order_migration_maturity_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: true
            referencedRelation: "public_work_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "work_order_migration_maturity_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: true
            referencedRelation: "skill_signals_canonical"
            referencedColumns: ["work_order_id"]
          },
          {
            foreignKeyName: "work_order_migration_maturity_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: true
            referencedRelation: "work_order_migration_readiness"
            referencedColumns: ["work_order_id"]
          },
          {
            foreignKeyName: "work_order_migration_maturity_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: true
            referencedRelation: "work_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      work_order_task_evidence_requirements: {
        Row: {
          accepted_evidence_types: Database["public"]["Enums"]["evidence_type"][]
          created_at: string
          evidence_basis: Database["public"]["Enums"]["evidence_basis"]
          id: string
          instructions: string | null
          is_active: boolean
          is_required: boolean
          label: string
          max_artifacts: number
          min_artifacts: number
          min_duration_seconds: number | null
          order_index: number
          provenance: string
          requirement_key: string
          requires_pair: boolean
          response_schema: Json | null
          task_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          accepted_evidence_types: Database["public"]["Enums"]["evidence_type"][]
          created_at?: string
          evidence_basis: Database["public"]["Enums"]["evidence_basis"]
          id?: string
          instructions?: string | null
          is_active?: boolean
          is_required?: boolean
          label: string
          max_artifacts?: number
          min_artifacts?: number
          min_duration_seconds?: number | null
          order_index?: number
          provenance?: string
          requirement_key: string
          requires_pair?: boolean
          response_schema?: Json | null
          task_id: string
          updated_at?: string
        }
        Update: {
          accepted_evidence_types?: Database["public"]["Enums"]["evidence_type"][]
          created_at?: string
          evidence_basis?: Database["public"]["Enums"]["evidence_basis"]
          id?: string
          instructions?: string | null
          is_active?: boolean
          is_required?: boolean
          label?: string
          max_artifacts?: number
          min_artifacts?: number
          min_duration_seconds?: number | null
          order_index?: number
          provenance?: string
          requirement_key?: string
          requires_pair?: boolean
          response_schema?: Json | null
          task_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "work_order_task_evidence_requirements_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "work_order_tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      work_order_tasks: {
        Row: {
          created_at: string
          description: string | null
          id: string
          order_index: number
          source_task_id: string | null
          stage: string | null
          title: string
          work_order_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          order_index?: number
          source_task_id?: string | null
          stage?: string | null
          title: string
          work_order_id: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          order_index?: number
          source_task_id?: string | null
          stage?: string | null
          title?: string
          work_order_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "work_order_tasks_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "public_work_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "work_order_tasks_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "skill_signals_canonical"
            referencedColumns: ["work_order_id"]
          },
          {
            foreignKeyName: "work_order_tasks_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_order_migration_readiness"
            referencedColumns: ["work_order_id"]
          },
          {
            foreignKeyName: "work_order_tasks_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      work_orders: {
        Row: {
          category_key: string | null
          channel_id: string | null
          cover_image_prompt: string | null
          cover_image_url: string | null
          created_at: string
          description: string | null
          difficulty: Database["public"]["Enums"]["work_order_difficulty"]
          estimated_time_minutes: number | null
          evidence_requirements: Json | null
          fgn_origin_challenge_id: string | null
          game_title: Database["public"]["Enums"]["game_title"]
          generated_name: string | null
          id: string
          is_active: boolean | null
          max_attempts: number | null
          metadata: NonNullable<Json>
          owner_tenant_id: string | null
          record_version: number
          simulation_activity_id: string | null
          source_challenge_id: string | null
          success_criteria: Json | null
          tenant_id: string | null
          title: string | null
          visibility: string
          xp_reward: number
        }
        ComputedFields: never
        Insert: {
          category_key?: string | null
          channel_id?: string | null
          cover_image_prompt?: string | null
          cover_image_url?: string | null
          created_at?: string
          description?: string | null
          difficulty?: Database["public"]["Enums"]["work_order_difficulty"]
          estimated_time_minutes?: number | null
          evidence_requirements?: Json | null
          fgn_origin_challenge_id?: string | null
          game_title: Database["public"]["Enums"]["game_title"]
          generated_name?: string | null
          id?: string
          is_active?: boolean | null
          max_attempts?: number | null
          metadata?: NonNullable<Json>
          owner_tenant_id?: string | null
          record_version?: number
          simulation_activity_id?: string | null
          source_challenge_id?: string | null
          success_criteria?: Json | null
          tenant_id?: string | null
          title?: string | null
          visibility?: string
          xp_reward?: number
        }
        Update: {
          category_key?: string | null
          channel_id?: string | null
          cover_image_prompt?: string | null
          cover_image_url?: string | null
          created_at?: string
          description?: string | null
          difficulty?: Database["public"]["Enums"]["work_order_difficulty"]
          estimated_time_minutes?: number | null
          evidence_requirements?: Json | null
          fgn_origin_challenge_id?: string | null
          game_title?: Database["public"]["Enums"]["game_title"]
          generated_name?: string | null
          id?: string
          is_active?: boolean | null
          max_attempts?: number | null
          metadata?: NonNullable<Json>
          owner_tenant_id?: string | null
          record_version?: number
          simulation_activity_id?: string | null
          source_challenge_id?: string | null
          success_criteria?: Json | null
          tenant_id?: string | null
          title?: string | null
          visibility?: string
          xp_reward?: number
        }
        Relationships: [
          {
            foreignKeyName: "work_orders_category_key_fkey"
            columns: ["category_key"]
            isOneToOne: false
            referencedRelation: "sim_categories"
            referencedColumns: ["key"]
          },
          {
            foreignKeyName: "work_orders_channel_id_fkey"
            columns: ["channel_id"]
            isOneToOne: false
            referencedRelation: "game_channels"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "work_orders_owner_tenant_id_fkey"
            columns: ["owner_tenant_id"]
            isOneToOne: false
            referencedRelation: "public_communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "work_orders_owner_tenant_id_fkey"
            columns: ["owner_tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "work_orders_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "public_communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "work_orders_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      public_communities: {
        Row: {
          brand_color: string | null
          category_type:
            | Database["public"]["Enums"]["community_category_type"]
            | null
          cover_image_url: string | null
          created_at: string | null
          description: string | null
          id: string | null
          is_verified: boolean | null
          location: string | null
          logo_url: string | null
          member_count: number | null
          name: string | null
          slug: string | null
          website_url: string | null
        }
        ComputedFields: never
        Insert: {
          brand_color?: string | null
          category_type?:
            | Database["public"]["Enums"]["community_category_type"]
            | null
          cover_image_url?: string | null
          created_at?: string | null
          description?: string | null
          id?: string | null
          is_verified?: boolean | null
          location?: string | null
          logo_url?: string | null
          member_count?: number | null
          name?: string | null
          slug?: string | null
          website_url?: string | null
        }
        Update: {
          brand_color?: string | null
          category_type?:
            | Database["public"]["Enums"]["community_category_type"]
            | null
          cover_image_url?: string | null
          created_at?: string | null
          description?: string | null
          id?: string | null
          is_verified?: boolean | null
          location?: string | null
          logo_url?: string | null
          member_count?: number | null
          name?: string | null
          slug?: string | null
          website_url?: string | null
        }
        Relationships: []
      }
      public_lesson_outlines: {
        Row: {
          course_id: string | null
          id: string | null
          lesson_type: Database["public"]["Enums"]["lesson_type"] | null
          module_id: string | null
          order_index: number | null
          title: string | null
          work_order_id: string | null
          xp_reward: number | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "lessons_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "modules"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lessons_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "public_work_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lessons_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "skill_signals_canonical"
            referencedColumns: ["work_order_id"]
          },
          {
            foreignKeyName: "lessons_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_order_migration_readiness"
            referencedColumns: ["work_order_id"]
          },
          {
            foreignKeyName: "lessons_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "modules_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      public_work_orders: {
        Row: {
          cover_image_url: string | null
          created_at: string | null
          description: string | null
          difficulty:
            | Database["public"]["Enums"]["work_order_difficulty"]
            | null
          game_title: Database["public"]["Enums"]["game_title"] | null
          generated_name: string | null
          id: string | null
          is_active: boolean | null
          tenant_id: string | null
          title: string | null
          xp_reward: number | null
        }
        ComputedFields: never
        Insert: {
          cover_image_url?: string | null
          created_at?: string | null
          description?: string | null
          difficulty?:
            | Database["public"]["Enums"]["work_order_difficulty"]
            | null
          game_title?: Database["public"]["Enums"]["game_title"] | null
          generated_name?: string | null
          id?: string | null
          is_active?: boolean | null
          tenant_id?: string | null
          title?: string | null
          xp_reward?: number | null
        }
        Update: {
          cover_image_url?: string | null
          created_at?: string | null
          description?: string | null
          difficulty?:
            | Database["public"]["Enums"]["work_order_difficulty"]
            | null
          game_title?: Database["public"]["Enums"]["game_title"] | null
          generated_name?: string | null
          id?: string | null
          is_active?: boolean | null
          tenant_id?: string | null
          title?: string | null
          xp_reward?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "work_orders_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "public_communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "work_orders_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      skill_signals_canonical: {
        Row: {
          canonical_classification:
            | Database["public"]["Enums"]["skill_classification"]
            | null
          canonical_domain: string | null
          canonical_skill_id: string | null
          canonical_skill_key: string | null
          canonical_skill_name: string | null
          completion_id: string | null
          confidence: number | null
          created_at: string | null
          id: string | null
          is_superseded: boolean | null
          observed_at: string | null
          observed_in_game: Database["public"]["Enums"]["game_title"] | null
          provenance: Json | null
          signal_strength_scheme: string | null
          signal_strength_value: string | null
          simulation_activity_id: string | null
          skill_key: string | null
          task_demonstration_id: string | null
          task_skill_mapping_id: string | null
          tenant_id: string | null
          user_id: string | null
          work_order_id: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "skill_signals_completion_id_fkey"
            columns: ["completion_id"]
            isOneToOne: false
            referencedRelation: "user_work_order_completions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "skill_signals_task_demonstration_id_fkey"
            columns: ["task_demonstration_id"]
            isOneToOne: false
            referencedRelation: "task_demonstrations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "skill_signals_task_skill_mapping_id_fkey"
            columns: ["task_skill_mapping_id"]
            isOneToOne: false
            referencedRelation: "task_skill_mappings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "skill_signals_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "public_communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "skill_signals_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      user_points_balance: {
        Row: {
          balance: number | null
          points_type: Database["public"]["Enums"]["points_type"] | null
          user_id: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      work_order_migration_readiness: {
        Row: {
          academy_native: boolean | null
          approved_level: number | null
          approved_mapping_count: number | null
          canonical_activity_linked: boolean | null
          canonical_name: string | null
          criteria_count: number | null
          game_title: string | null
          gating_criteria_count: number | null
          industry_domain: string | null
          is_active: boolean | null
          level1_approved_at: string | null
          level1_eligible: boolean | null
          level2_approved_at: string | null
          level2_eligible: boolean | null
          level3_approved_at: string | null
          level3_eligible: boolean | null
          mapping_count: number | null
          mappings_with_direct_bases: number | null
          owner_tenant_id: string | null
          requirement_count: number | null
          simulation_activity_id: string | null
          task_count: number | null
          tasks_with_mappings: number | null
          tasks_with_requirements: number | null
          title: string | null
          visibility: string | null
          work_order_id: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "work_orders_owner_tenant_id_fkey"
            columns: ["owner_tenant_id"]
            isOneToOne: false
            referencedRelation: "public_communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "work_orders_owner_tenant_id_fkey"
            columns: ["owner_tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      approve_webhook_destination: {
        Args: { p_subscription_id: string }
        Returns: undefined
      }
      award_lesson_xp: { Args: { p_lesson_id: string }; Returns: number }
      award_pilot_review_reward: {
        Args: { p_amount?: number; p_demonstration_id: string }
        Returns: string
      }
      award_work_order_xp: {
        Args: { p_completion_id: string }
        Returns: number
      }
      backfill_credentials_for_course: {
        Args: { p_course_id: string }
        Returns: {
          completions_scanned: number
          minted_count: number
          skipped_count: number
        }[]
      }
      bump_catalog_version: { Args: { p_source: string }; Returns: undefined }
      calculate_readiness: {
        Args: { p_career_path_id?: string; p_user_id: string }
        Returns: {
          career_path_id: string
          matched_count: number
          matched_labels: string[]
          readiness_pct: number
          total_count: number
        }[]
      }
      can_access_lesson: {
        Args: { p_lesson_id: string; p_user_id: string }
        Returns: boolean
      }
      can_review_tenant_evidence: {
        Args: { p_tenant: string }
        Returns: boolean
      }
      can_view_profile: {
        Args: { profile_id: string; viewer_id: string }
        Returns: boolean
      }
      claim_learning_source_attempt: {
        Args: {
          p_action: string
          p_delivery_id: string
          p_request: Json
          p_source_slug: string
        }
        Returns: {
          attempt_id: string
          claimed: boolean
          prior_status: string
        }[]
      }
      complete_task_review: {
        Args: { p_demonstration_id: string }
        Returns: Json
      }
      compute_signal_strength_v2: {
        Args: { p_demo: string; p_mapping: string }
        Returns: Json
      }
      create_post_auth_intent: { Args: { p_path: string }; Returns: string }
      create_skill_signals_for_demonstration: {
        Args: { p_demo: string }
        Returns: number
      }
      current_or_user_tenant: { Args: { p_user?: string }; Returns: string }
      current_tenant_id: { Args: { p_user?: string }; Returns: string }
      ensure_skill_passport: { Args: { p_user_id: string }; Returns: string }
      ensure_task_demonstration: {
        Args: { p_completion_id: string; p_task_id: string }
        Returns: string
      }
      evidence_tenant_for_user: { Args: { p_user: string }; Returns: string }
      generate_app_api_key: { Args: { p_app_id: string }; Returns: string }
      get_accessible_tenants: {
        Args: { p_user_id?: string }
        Returns: string[]
      }
      get_ai_model_configs_safe: {
        Args: Record<PropertyKey, never>
        Returns: {
          created_at: string
          display_name: string
          has_api_key: boolean
          id: string
          is_default: boolean
          is_enabled: boolean
          max_tokens: number
          model_id: string
          provider: string
          updated_at: string
          use_for: string[]
        }[]
      }
      get_child_tenants: { Args: { p_tenant_id: string }; Returns: string[] }
      get_course_progress: {
        Args: { p_course_id: string; p_user_id: string }
        Returns: number
      }
      get_embed_config: {
        Args: { p_token: string }
        Returns: {
          display_count: number
          game_title: string
          id: string
          show_avatars: boolean
          show_change: boolean
          tenant_id: string
          theme: string
          title: string
          work_order_id: string
        }[]
      }
      get_event_participants: {
        Args: { p_event_id: string }
        Returns: {
          avatar_url: string
          registered_at: string
          user_id: string
          username: string
        }[]
      }
      get_event_registration_counts: {
        Args: { p_event_ids: string[] }
        Returns: {
          event_id: string
          registration_count: number
        }[]
      }
      get_leaderboard_data:
        | {
            Args: Record<PropertyKey, never>
            Returns: {
              avatar_url: string
              employability_score: number
              total_play_time_hours: number
              total_xp: number
              user_id: string
              username: string
            }[]
          }
        | {
            Args: { _game_title?: string }
            Returns: {
              avatar_url: string
              employability_score: number
              total_play_time_hours: number
              total_xp: number
              user_id: string
              username: string
            }[]
          }
      get_parent_tenants: { Args: { p_tenant_id: string }; Returns: string[] }
      get_public_profile_data: {
        Args: { profile_ids?: string[] }
        Returns: {
          avatar_url: string
          id: string
          username: string
        }[]
      }
      get_tenant_admin_details: {
        Args: { p_tenant_id: string }
        Returns: {
          dba: string
          hq_city: string
          hq_country: string
          hq_state: string
          hq_street: string
          hq_zip: string
          legal_name: string
          primary_contact_email: string
          primary_contact_name: string
          primary_contact_phone: string
        }[]
      }
      get_user_id_by_email: { Args: { p_email: string }; Returns: string }
      get_user_level: { Args: { p_user_id: string }; Returns: number }
      get_user_total_xp: { Args: { p_user_id: string }; Returns: number }
      get_work_order_visibility_report: {
        Args: { p_work_order_id: string }
        Returns: {
          included: boolean
          is_owner: boolean
          tenant_id: string
          tenant_name: string
          uses_curation: boolean
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      has_tenant_role: {
        Args: {
          p_role: Database["public"]["Enums"]["community_membership_role"]
          p_tenant_id: string
          p_user_id: string
        }
        Returns: boolean
      }
      has_tenant_role_inherited: {
        Args: {
          p_role: Database["public"]["Enums"]["community_membership_role"]
          p_tenant_id: string
          p_user_id: string
        }
        Returns: boolean
      }
      is_approved_member: { Args: { p_tenant: string }; Returns: boolean }
      is_course_visible: {
        Args: { p_id: string; p_user: string }
        Returns: boolean
      }
      is_event_visible: {
        Args: { p_id: string; p_user: string }
        Returns: boolean
      }
      is_tenant_admin: {
        Args: { p_tenant_id: string; p_user_id: string }
        Returns: boolean
      }
      is_work_order_visible: {
        Args: { p_id: string; p_user: string }
        Returns: boolean
      }
      provision_fgn_scorm_toolkit_app: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      purge_expired_passport_link_tokens: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      purge_expired_scorm_launch_tokens: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      recompute_task_demonstration: {
        Args: { p_demo: string }
        Returns: Database["public"]["Enums"]["demonstration_status"]
      }
      redeem_points: {
        Args: { p_option_id: string; p_request_key?: string }
        Returns: string
      }
      redeem_registration_code: { Args: { p_code: string }; Returns: string }
      reopen_task_review: {
        Args: { p_demonstration_id: string }
        Returns: Database["public"]["Enums"]["demonstration_status"]
      }
      requirement_task_id: { Args: { p_requirement: string }; Returns: string }
      resolve_canonical_skill: {
        Args: {
          p_game?: Database["public"]["Enums"]["game_title"]
          p_skill_key: string
        }
        Returns: string
      }
      resolve_post_auth_intent: { Args: { p_id: string }; Returns: string }
      reverse_redemption: {
        Args: { p_note?: string; p_redemption_id: string }
        Returns: string
      }
      security_can_access_subject: {
        Args: { p_subject: string }
        Returns: boolean
      }
      security_can_access_tenant: {
        Args: { p_tenant: string }
        Returns: boolean
      }
      security_internal_calculate_readiness: {
        Args: { p_career_path_id?: string; p_user_id: string }
        Returns: {
          career_path_id: string
          matched_count: number
          matched_labels: string[]
          readiness_pct: number
          total_count: number
        }[]
      }
      security_internal_current_or_user_tenant: {
        Args: { p_user?: string }
        Returns: string
      }
      security_internal_current_tenant_id: {
        Args: { p_user?: string }
        Returns: string
      }
      security_internal_ensure_skill_passport: {
        Args: { p_user_id: string }
        Returns: string
      }
      security_internal_evidence_tenant_for_user: {
        Args: { p_user: string }
        Returns: string
      }
      security_internal_generate_app_api_key: {
        Args: { p_app_id: string }
        Returns: string
      }
      security_internal_get_accessible_tenants: {
        Args: { p_user_id?: string }
        Returns: string[]
      }
      security_internal_get_child_tenants: {
        Args: { p_tenant_id: string }
        Returns: string[]
      }
      security_internal_get_event_participants: {
        Args: { p_event_id: string }
        Returns: {
          avatar_url: string
          registered_at: string
          user_id: string
          username: string
        }[]
      }
      security_internal_get_leaderboard_data:
        | {
            Args: Record<PropertyKey, never>
            Returns: {
              avatar_url: string
              employability_score: number
              total_play_time_hours: number
              total_xp: number
              user_id: string
              username: string
            }[]
          }
        | {
            Args: { _game_title?: string }
            Returns: {
              avatar_url: string
              employability_score: number
              total_play_time_hours: number
              total_xp: number
              user_id: string
              username: string
            }[]
          }
      security_internal_get_parent_tenants: {
        Args: { p_tenant_id: string }
        Returns: string[]
      }
      security_trusted_database_call: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      shadow_signal_strength_v2: {
        Args: { p_signal_id: string }
        Returns: Json
      }
      studio_rate_limit_hit: {
        Args: { p_hash: string; p_window: string }
        Returns: number
      }
      studio_vocabulary: { Args: Record<PropertyKey, never>; Returns: Json }
      submit_lesson_quiz: {
        Args: { p_answers: Json; p_lesson_id: string }
        Returns: Json
      }
      task_work_order_id: { Args: { p_task: string }; Returns: string }
      tenant_curation_enforced: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      upsert_scorm_course_bundle: {
        Args: {
          p_ai_enhanced: Json
          p_bundle_id: string
          p_course_id: string
          p_cover_image_url: string
          p_description: string
          p_destination: string
          p_generated_by: string
          p_join_rows: Json
          p_manifest_url: string
          p_scorm_version: string
          p_source_challenge_id: string
          p_title: string
          p_wipe_progress: boolean
          p_work_order_id: string
        }
        Returns: string
      }
      user_tenant_id: { Args: { p_user: string }; Returns: string }
      validate_registration_code: {
        Args: { p_code: string }
        Returns: {
          code: string
          id: string
          is_valid: boolean
          tenant_id: string
          tenant_name: string
        }[]
      }
      verify_app_api_key: {
        Args: { p_api_key: string }
        Returns: {
          app_slug: string
          can_issue: boolean
          can_read: boolean
          types_allowed: string[]
        }[]
      }
      work_order_publication_issues: {
        Args: { p_work_order_id: string }
        Returns: string[]
      }
    }
    Enums: {
      achievement_category: "mastery" | "streak" | "social" | "special"
      achievement_rarity: "common" | "rare" | "epic" | "legendary"
      achievement_trigger:
        | "points"
        | "lessons"
        | "courses"
        | "time"
        | "score"
        | "streak"
      app_role: "admin" | "moderator" | "user" | "super_admin" | "developer"
      artifact_status:
        | "draft"
        | "submitted"
        | "under_review"
        | "superseded"
        | "withdrawn"
      assessment_outcome: "met" | "partially_met" | "not_met" | "not_observed"
      association_status:
        | "claimed"
        | "under_review"
        | "accepted"
        | "rejected"
        | "needs_revision"
        | "needs_practice"
      community_approval_status:
        | "pending"
        | "approved"
        | "rejected"
        | "needs_revision"
      community_category_type:
        | "geography"
        | "broadband_provider"
        | "trade_skill"
        | "school"
        | "employer"
        | "training_center"
        | "government"
        | "nonprofit"
        | "community_organization"
        | "club"
        | "cte"
      community_membership_role:
        | "member"
        | "moderator"
        | "admin"
        | "student"
        | "employee"
        | "apprentice"
        | "instructor"
        | "manager"
        | "subscriber"
        | "owner"
      completion_status: "in_progress" | "completed" | "failed"
      credential_type:
        | "course_completion"
        | "certification"
        | "badge"
        | "skill_verification"
      demonstration_status:
        | "not_started"
        | "evidence_submitted"
        | "under_review"
        | "needs_revision"
        | "demonstrated"
        | "not_demonstrated"
      difficulty_level: "beginner" | "intermediate" | "advanced"
      event_status:
        | "draft"
        | "published"
        | "registration_open"
        | "in_progress"
        | "completed"
        | "cancelled"
      event_type: "quest" | "head_to_head"
      evidence_basis:
        | "outcome_capture"
        | "process_capture"
        | "written_reasoning"
        | "structured_result"
        | "human_observation"
        | "telemetry"
      evidence_quality: "insufficient" | "adequate" | "strong"
      evidence_review_status:
        | "pending"
        | "approved"
        | "rejected"
        | "needs_revision"
      evidence_type:
        | "screenshot"
        | "video_clip"
        | "video_timecode_reference"
        | "before_after_pair"
        | "written_annotation"
        | "structured_form"
        | "document"
      game_title:
        | "ATS"
        | "Farming_Sim"
        | "Construction_Sim"
        | "Mechanic_Sim"
        | "Fiber_Tech"
        | "Roadcraft"
        | "MSFS_2024"
        | "House_Flipper"
        | "House_Flipper_2"
        | "Electrician_Sim"
        | "SEE_SIM"
      invitation_status: "pending" | "accepted" | "expired" | "revoked"
      lesson_type: "video" | "reading" | "quiz" | "simulation" | "work_order"
      match_status: "pending" | "in_progress" | "completed"
      membership_request_status: "pending" | "approved" | "rejected"
      notification_type:
        | "challenge_completed"
        | "credential_issued"
        | "xp_earned"
        | "work_order_graded"
        | "community_approved"
        | "achievement_earned"
        | "system"
        | "knowledge_check_available"
      play_sync_direction: "inbound" | "outbound"
      play_sync_status: "queued" | "completed" | "failed" | "duplicate"
      points_type: "xp" | "credits" | "tokens"
      progress_status: "not_started" | "in_progress" | "completed" | "failed"
      registration_status: "registered" | "confirmed" | "cancelled" | "no_show"
      skill_classification:
        | "transferable"
        | "domain_specific"
        | "simulation_specific"
        | "needs_review"
      skill_relationship: "primary" | "supporting" | "prerequisite_context"
      source_type:
        | "lesson"
        | "module"
        | "course"
        | "achievement"
        | "bonus"
        | "redemption"
        | "work_order"
      work_order_difficulty: "beginner" | "intermediate" | "advanced"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      achievement_category: ["mastery", "streak", "social", "special"],
      achievement_rarity: ["common", "rare", "epic", "legendary"],
      achievement_trigger: [
        "points",
        "lessons",
        "courses",
        "time",
        "score",
        "streak",
      ],
      app_role: ["admin", "moderator", "user", "super_admin", "developer"],
      artifact_status: [
        "draft",
        "submitted",
        "under_review",
        "superseded",
        "withdrawn",
      ],
      assessment_outcome: ["met", "partially_met", "not_met", "not_observed"],
      association_status: [
        "claimed",
        "under_review",
        "accepted",
        "rejected",
        "needs_revision",
        "needs_practice",
      ],
      community_approval_status: [
        "pending",
        "approved",
        "rejected",
        "needs_revision",
      ],
      community_category_type: [
        "geography",
        "broadband_provider",
        "trade_skill",
        "school",
        "employer",
        "training_center",
        "government",
        "nonprofit",
        "community_organization",
        "club",
        "cte",
      ],
      community_membership_role: [
        "member",
        "moderator",
        "admin",
        "student",
        "employee",
        "apprentice",
        "instructor",
        "manager",
        "subscriber",
        "owner",
      ],
      completion_status: ["in_progress", "completed", "failed"],
      credential_type: [
        "course_completion",
        "certification",
        "badge",
        "skill_verification",
      ],
      demonstration_status: [
        "not_started",
        "evidence_submitted",
        "under_review",
        "needs_revision",
        "demonstrated",
        "not_demonstrated",
      ],
      difficulty_level: ["beginner", "intermediate", "advanced"],
      event_status: [
        "draft",
        "published",
        "registration_open",
        "in_progress",
        "completed",
        "cancelled",
      ],
      event_type: ["quest", "head_to_head"],
      evidence_basis: [
        "outcome_capture",
        "process_capture",
        "written_reasoning",
        "structured_result",
        "human_observation",
        "telemetry",
      ],
      evidence_quality: ["insufficient", "adequate", "strong"],
      evidence_review_status: [
        "pending",
        "approved",
        "rejected",
        "needs_revision",
      ],
      evidence_type: [
        "screenshot",
        "video_clip",
        "video_timecode_reference",
        "before_after_pair",
        "written_annotation",
        "structured_form",
        "document",
      ],
      game_title: [
        "ATS",
        "Farming_Sim",
        "Construction_Sim",
        "Mechanic_Sim",
        "Fiber_Tech",
        "Roadcraft",
        "MSFS_2024",
        "House_Flipper",
        "House_Flipper_2",
        "Electrician_Sim",
        "SEE_SIM",
      ],
      invitation_status: ["pending", "accepted", "expired", "revoked"],
      lesson_type: ["video", "reading", "quiz", "simulation", "work_order"],
      match_status: ["pending", "in_progress", "completed"],
      membership_request_status: ["pending", "approved", "rejected"],
      notification_type: [
        "challenge_completed",
        "credential_issued",
        "xp_earned",
        "work_order_graded",
        "community_approved",
        "achievement_earned",
        "system",
        "knowledge_check_available",
      ],
      play_sync_direction: ["inbound", "outbound"],
      play_sync_status: ["queued", "completed", "failed", "duplicate"],
      points_type: ["xp", "credits", "tokens"],
      progress_status: ["not_started", "in_progress", "completed", "failed"],
      registration_status: ["registered", "confirmed", "cancelled", "no_show"],
      skill_classification: [
        "transferable",
        "domain_specific",
        "simulation_specific",
        "needs_review",
      ],
      skill_relationship: ["primary", "supporting", "prerequisite_context"],
      source_type: [
        "lesson",
        "module",
        "course",
        "achievement",
        "bonus",
        "redemption",
        "work_order",
      ],
      work_order_difficulty: ["beginner", "intermediate", "advanced"],
    },
  },
} as const
