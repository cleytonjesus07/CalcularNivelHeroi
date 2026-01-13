import { text, confirm } from "@clack/prompts";

let repeat = true;
do {
  const hero = {
    name: await text({
      message: "Digite o nome do herói: ",
      placeholder: "Meu herói legal...",
      initialValue: "",
      validate(value) {
        if (value.length === 0) return "Nome obrigatório!";
      },
    }),
    experience: await text({
      message: "Quantos pontos de experiência?",
      placeholder: "8000",
      initialValue: "",
      validate(value) {
        if (value < 0) return "Somente valores positivos!";
      },
    }),
  };

  let level = "";

  if (hero.experience < 1000) {
    level = "Ferro";
  } else if (hero.experience < 2000) {
    level = "Bronze";
  } else if (hero.experience < 5000) {
    level = "Prata";
  } else if (hero.experience < 7000) {
    level = "Ouro";
  } else if (hero.experience < 8000) {
    level = "Platina";
  } else if (hero.experience < 9000) {
    level = "Ascendente";
  } else if (hero.experience < 10000) {
    level = "Imortal";
  } else if (hero.experience >= 10.001) {
    level = "Radiante";
  }

  console.log(
    `\nO Herói de nome ${hero.name} está no nível de ${level}(XP:${hero.experience}))`
  );

  repeat = await confirm({
    message: "Deseja fazer novamente?",
  });
} while (repeat);
