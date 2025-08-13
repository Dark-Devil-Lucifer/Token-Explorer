use actix_web::{web, App, HttpServer, Responder, HttpResponse};
use serde::{Deserialize, Serialize};
use std::sync::{Arc, RwLock};
use chrono::Utc;

#[derive(Debug, Serialize, Deserialize, Clone)]
struct Transaction {
    from: String,
    to: String,
    amount: u64,
    ts: u64, // timestamp
}

#[derive(Debug, Default)]
struct Ledger {
    transactions: Vec<Transaction>,
}

#[derive(Debug)]
struct AppState(Arc<RwLock<Ledger>>);

#[derive(Debug, Deserialize)]
struct TransactionInput {
    to: Option<String>,
    amount: u64,
}

async fn mint(
    state: web::Data<AppState>,
    input: web::Json<TransactionInput>,
) -> impl Responder {
    let mut g = state.0.write().unwrap(); // ✅ use write() for RwLock

    g.transactions.push(Transaction {
        from: String::new(), // empty string as default (could also use "mint")
        to: input.to.clone().unwrap_or_default(),
        amount: input.amount,
        ts: Utc::now().timestamp() as u64, // ✅ cast i64 → u64
    });

    HttpResponse::Ok().json("Minted successfully")
}

async fn list_transactions(state: web::Data<AppState>) -> impl Responder {
    let g = state.0.read().unwrap();
    HttpResponse::Ok().json(&g.transactions)
}

#[actix_web::main]
async fn main() -> std::io::Result<()> {
    let state = web::Data::new(AppState(Arc::new(RwLock::new(Ledger::default()))));

    HttpServer::new(move || {
        App::new()
            .app_data(state.clone())
            .route("/mint", web::post().to(mint))
            .route("/transactions", web::get().to(list_transactions))
    })
    .bind("127.0.0.1:8080")?
    .run()
    .await
}

